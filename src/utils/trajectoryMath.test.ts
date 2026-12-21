import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateHistoricalRouteKm,
  calculateCumulativeDistance,
  filterStops,
  filterLiteraryWorks,
} from './trajectoryMath';
import { SU_SHI_STOPS } from '../data/suShiChronicle';

test('calculateHistoricalRouteKm computes positive distance between Meizhou and Kaifeng', () => {
  const distKm = calculateHistoricalRouteKm([103.848, 30.075], [114.307, 34.797]);
  assert.ok(distKm > 1100 && distKm < 1800, `Expected realistic distance, got ${distKm} km`);
});

test('calculateCumulativeDistance accumulates over 20,000 km across all 20 life stops', () => {
  const startStats = calculateCumulativeDistance(SU_SHI_STOPS, 0, 0);
  assert.equal(startStats.totalKm, 0);
  assert.equal(startStats.totalSongLi, 0);

  const fullLifeStats = calculateCumulativeDistance(SU_SHI_STOPS, SU_SHI_STOPS.length - 1, 0);
  assert.ok(
    fullLifeStats.totalKm > 20000,
    `Expected Su Shi lifetime travel > 20,000 km, got ${fullLifeStats.totalKm}`
  );
  assert.equal(fullLifeStats.totalSongLi, fullLifeStats.totalKm * 2);
});


test('filterStops filters by phase and search keyword', () => {
  const huangzhouStops = filterStops(SU_SHI_STOPS, 'huangzhou');
  assert.equal(huangzhouStops.length, 2);
  assert.equal(huangzhouStops[0].shortSongName, '黄州（东坡）');

  const queryStops = filterStops(SU_SHI_STOPS, 'all', '赤壁');
  assert.ok(queryStops.some((s) => s.id === 10));
});

test('filterLiteraryWorks filters by genre and keyword', () => {
  const ciWorks = filterLiteraryWorks(SU_SHI_STOPS, '词');
  assert.ok(ciWorks.length >= 6);

  const shuidiao = filterLiteraryWorks(SU_SHI_STOPS, 'all', '明月几时有');
  assert.equal(shuidiao.length, 1);
  assert.equal(shuidiao[0].stop.shortSongName, '密州');
});

test('getStopThreePeriodCategory classifies stops into the 3 reference trajectory periods', async () => {
  const { getStopThreePeriodCategory } = await import('./trajectoryMath');

  assert.equal(getStopThreePeriodCategory(0), 'pre-utai');
  assert.equal(getStopThreePeriodCategory(8), 'pre-utai');
  assert.equal(getStopThreePeriodCategory(9), 'huangzhou-yuanyou');
  assert.equal(getStopThreePeriodCategory(14), 'huangzhou-yuanyou');
  assert.equal(getStopThreePeriodCategory(15), 'south-exile');
  assert.equal(getStopThreePeriodCategory(19), 'south-exile');
});

test('getPointAlongSvgPath and getPartialSvgPath move dot and line tip together along true curved Bézier arcs', async () => {
  const {
    getPointAlongSvgPath,
    getPartialSvgPath,
    getTravelerStateOnReliefMap,
  } = await import('./trajectoryMath');
  const { CURVED_TRAJECTORY_ARCS, STOP_RELIEF_COORDS } = await import(
    '../data/reliefMapLayout'
  );

  // 1. Verify all 19 arcs form a continuous chain (end of arc[i-1] === start of arc[i])
  for (let i = 0; i < CURVED_TRAJECTORY_ARCS.length; i++) {
    const arc = CURVED_TRAJECTORY_ARCS[i];
    const startPt = getPointAlongSvgPath(arc.d, 0);
    const endPt = getPointAlongSvgPath(arc.d, 1);

    if (i === 0) {
      assert.deepEqual([startPt.x, startPt.y], STOP_RELIEF_COORDS[0]);
    } else {
      const prevEnd = getPointAlongSvgPath(CURVED_TRAJECTORY_ARCS[i - 1].d, 1);
      assert.deepEqual(
        [startPt.x, startPt.y],
        [prevEnd.x, prevEnd.y],
        `Arc ${arc.id} start should match previous arc end`
      );
    }
    assert.ok(endPt.x > 0 && endPt.y > 0);
  }

  // 2. Verify the dot follows the curved path (not a straight line) and matches the growing tip of getPartialSvgPath
  const arc1 = CURVED_TRAJECTORY_ARCS[0]; // 眉州 (226, 708) -> 成都 -> 凤翔 -> 京兆府 -> 开封 (592, 490)
  const midCurve = getPointAlongSvgPath(arc1.d, 0.5);
  const straightMidY = (708 + 490) / 2; // 599 on a straight line
  // Because arc-1 curves northwest through Chengdu and Fengxiang (y=526), its midpoint Y is significantly north (< 550) of the straight line (599)
  assert.ok(
    midCurve.y < straightMidY - 45,
    `Expected curved midpoint Y (${midCurve.y}) to follow northern curve through Fengxiang (< ${straightMidY - 45})`
  );

  // 3. Verify that for every progress t, the tip of getPartialSvgPath(d, t) equals getPointAlongSvgPath(d, t)
  for (const t of [0.15, 0.35, 0.5, 0.75, 0.92]) {
    const pt = getPointAlongSvgPath(arc1.d, t);
    const partialD = getPartialSvgPath(arc1.d, t);
    const nums = partialD.match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [];
    const tipX = nums[nums.length - 2];
    const tipY = nums[nums.length - 1];
    assert.equal(tipX, pt.x, `Partial path tip X at t=${t} must match dot X`);
    assert.equal(tipY, pt.y, `Partial path tip Y at t=${t} must match dot Y`);
  }

  // 4. Verify getTravelerStateOnReliefMap evaluates along the active stop's curved arc
  const travelerMid = getTravelerStateOnReliefMap(1, 0.5);
  assert.equal(travelerMid.x, midCurve.x);
  assert.equal(travelerMid.y, midCurve.y);
});

test('every stop 0..19 highlights strictly one destination city when stopped and zero cities while in transit', async () => {
  const { getTravelerStateOnReliefMap } = await import('./trajectoryMath');
  const {
    RELIEF_MAP_CITIES,
    STOP_TARGET_CITY_ID,
    getActiveTargetCityId,
  } = await import('../data/reliefMapLayout');

  assert.equal(STOP_TARGET_CITY_ID.length, SU_SHI_STOPS.length);

  for (let stopIdx = 0; stopIdx < SU_SHI_STOPS.length; stopIdx++) {
    // While in transit on legs 1..19, no city should highlight prematurely
    if (stopIdx > 0) {
      for (const midProgress of [0.1, 0.5, 0.95, 0.98]) {
        assert.equal(
          getActiveTargetCityId(stopIdx, midProgress),
          null,
          `Expected null target city while in transit at stop ${stopIdx} (progress=${midProgress})`
        );
      }
    }

    // When path deduction ends (legProgress = 1), strictly 1 target city highlights
    const targetId = getActiveTargetCityId(stopIdx, 1);
    assert.ok(targetId, `Expected a target city ID at stop ${stopIdx}`);

    const activeCities = RELIEF_MAP_CITIES.filter((c) => c.id === targetId);
    assert.equal(
      activeCities.length,
      1,
      `Stop ${stopIdx} (${SU_SHI_STOPS[stopIdx].shortSongName}) must highlight strictly 1 city`
    );

    const traveler = getTravelerStateOnReliefMap(stopIdx, 1);
    assert.equal(
      activeCities[0].x,
      traveler.x,
      `Stop ${stopIdx} highlighted city X (${activeCities[0].x}) must match resting dot X (${traveler.x})`
    );
    assert.equal(
      activeCities[0].y,
      traveler.y,
      `Stop ${stopIdx} highlighted city Y (${activeCities[0].y}) must match resting dot Y (${traveler.y})`
    );

    // Ensure Ruzhou, Chengdu, Jingzhaofu, Yingzhou (Anhui) never highlight on any stop
    for (const waypointId of ['ruzhou', 'chengdu', 'jingzhaofu', 'yingzhou-ah']) {
      assert.notEqual(
        activeCities[0].id,
        waypointId,
        `Waypoint city ${waypointId} should never highlight on stop ${stopIdx}`
      );
    }

    // Specifically on final stop 19 (Changzhou), strictly Changzhou is active
    if (stopIdx === 19) {
      assert.equal(activeCities[0].id, 'changzhou');
      assert.equal(activeCities[0].name, '常州');
    }
  }
});

test('all 19 legs trace authentic multi-waypoint Northern Song post-roads and waterways derived from NORTHERN_SONG_POSTAL_NODES and NORTHERN_SONG_POSTAL_NETWORK', async () => {
  const {
    NORTHERN_SONG_POSTAL_NODES,
    NORTHERN_SONG_POSTAL_NETWORK,
    CURVED_TRAJECTORY_ARCS,
    HISTORICAL_POST_WAYPOINTS,
    getActiveWaypointNameOnLeg,
  } = await import('../data/reliefMapLayout');
  const { getPointAlongSvgPath, getPartialSvgPath } = await import(
    './trajectoryMath'
  );

  // Verify the canonical Northern Song postal road & waterway coordinate dictionary and trunk corridors
  const postalNodeKeys = Object.keys(NORTHERN_SONG_POSTAL_NODES);
  assert.ok(
    postalNodeKeys.length >= 100,
    `Expected at least 100 Northern Song postal & waterway coordinate nodes, got ${postalNodeKeys.length}`
  );
  assert.equal(
    NORTHERN_SONG_POSTAL_NETWORK.length,
    13,
    'Expected 13 major Northern Song postal road and canal trunk corridors'
  );
  for (const trunk of NORTHERN_SONG_POSTAL_NETWORK) {
    assert.ok(trunk.nodeIds.length >= 5, `Trunk ${trunk.id} must have >= 5 nodes`);
    assert.equal(trunk.coordinates.length, trunk.nodeIds.length);
    assert.ok(trunk.d.startsWith('M '), `Trunk ${trunk.id} must have a valid SVG path d`);
  }

  assert.equal(CURVED_TRAJECTORY_ARCS.length, 19);
  assert.ok(HISTORICAL_POST_WAYPOINTS.length >= 25);

  for (const arc of CURVED_TRAJECTORY_ARCS) {
    assert.ok(
      arc.postalNodeIds.length >= 5,
      `Leg ${arc.id} should trace at least 5 postal network nodes, got ${arc.postalNodeIds.length}`
    );
    assert.equal(
      arc.waypoints.length,
      arc.postalNodeIds.length,
      `Leg ${arc.id} waypoints must be 1:1 derived from postalNodeIds`
    );
    assert.equal(
      arc.waypoints.length,
      arc.waypointNames.length,
      `Leg ${arc.id} waypoints and waypointNames length must match`
    );
    for (const nodeId of arc.postalNodeIds) {
      assert.ok(
        NORTHERN_SONG_POSTAL_NODES[nodeId],
        `Leg ${arc.id} references unknown postal node ID: ${nodeId}`
      );
    }
    assert.ok(arc.corridorName.length > 4);
    assert.ok(arc.routeDescription.length > 10);

    // Verify partial path tip matches dot across multi-segment post-road spline
    for (const t of [0.2, 0.5, 0.8]) {
      const pt = getPointAlongSvgPath(arc.d, t);
      const partial = getPartialSvgPath(arc.d, t);
      const nums = partial.match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [];
      assert.equal(nums[nums.length - 2], pt.x);
      assert.equal(nums[nums.length - 1], pt.y);
    }
  }

  // Verify real-time transit waypoint lookup returns intermediate post-stations in transit and null at endpoints
  assert.equal(getActiveWaypointNameOnLeg(1, 0), null);
  assert.equal(getActiveWaypointNameOnLeg(1, 1), null);
  const leg1MidStation = getActiveWaypointNameOnLeg(1, 0.5);
  assert.ok(
    ['凤翔', '扶风驿', '武功驿', '京兆府', '潼关', '大散关'].includes(
      leg1MidStation || ''
    ),
    `Expected Guanzhong/Qinling station at mid-leg 1, got ${leg1MidStation}`
  );

  const leg16SouthStation = getActiveWaypointNameOnLeg(16, 0.72);
  assert.ok(
    [
      '洪州',
      '丰城',
      '樟树镇',
      '吉州',
      '泰和',
      '万安惶恐滩',
      '虔州',
      '南安军',
      '大庾岭梅关',
      '南雄州',
      '韶州',
    ].includes(leg16SouthStation || ''),
    `Expected Jiangxi/Meiguan station on leg 16, got ${leg16SouthStation}`
  );

  // Verify clicking Ruzhou (primaryStopIndex = 10, Stop 11) animates a route that explicitly passes through Ruzhou [528, 520]
  const { RELIEF_MAP_CITIES } = await import('../data/reliefMapLayout');
  const ruzhouCity = RELIEF_MAP_CITIES.find((c) => c.id === 'ruzhou');
  assert.ok(ruzhouCity, 'Ruzhou city hub must exist');
  assert.equal(ruzhouCity.primaryStopIndex, 10);
  const stop11Arc = CURVED_TRAJECTORY_ARCS.find(
    (a) => a.toStopIndex === ruzhouCity.primaryStopIndex
  );
  assert.ok(stop11Arc, 'Stop 11 arc must exist');
  assert.ok(
    stop11Arc.postalNodeIds.includes('ruzhou'),
    'Stop 11 route must include ruzhou in postalNodeIds'
  );
  assert.ok(
    stop11Arc.waypoints.some(
      ([wx, wy]) => wx === ruzhouCity.x && wy === ruzhouCity.y
    ),
    `Stop 11 route must pass through exact Ruzhou coordinates [${ruzhouCity.x}, ${ruzhouCity.y}]`
  );
});

test('getCityAssociatedRoutes and getNextStopIndexForCityClick support multi-route city cycling and role classification (Scheme A + Scheme B)', async () => {
  const {
    getCityAssociatedRoutes,
    getNextStopIndexForCityClick,
  } = await import('../data/reliefMapLayout');

  // 1. Jingzhou has 2 routes: Stop 3 (index 2, 抵达此地) and Stop 4 (index 3, 由此出发)
  const jingzhouRoutes = getCityAssociatedRoutes('jingzhou');
  assert.equal(jingzhouRoutes.length, 2);
  assert.equal(jingzhouRoutes[0].stopIndex, 2);
  assert.equal(jingzhouRoutes[0].role, '抵达此地');
  assert.equal(jingzhouRoutes[1].stopIndex, 3);
  assert.equal(jingzhouRoutes[1].role, '由此出发');

  // Clicking Jingzhou from default stop 9 (Huangzhou) selects index 2 (Stop 3: arrival)
  const click1 = getNextStopIndexForCityClick('jingzhou', 9, null);
  assert.equal(click1, 2);

  // Clicking Jingzhou a second time while focused cycles to index 3 (Stop 4: departure)
  const click2 = getNextStopIndexForCityClick('jingzhou', click1, 'jingzhou');
  assert.equal(click2, 3);

  // Clicking Jingzhou a third time wraps back to index 2 (Stop 3: arrival)
  const click3 = getNextStopIndexForCityClick('jingzhou', click2, 'jingzhou');
  assert.equal(click3, 2);

  // 2. Ruzhou has 2 transit routes: Stop 11 (index 10) and Stop 17 (index 16)
  const ruzhouRoutes = getCityAssociatedRoutes('ruzhou');
  assert.equal(ruzhouRoutes.length, 2);
  assert.equal(ruzhouRoutes[0].stopIndex, 10);
  assert.equal(ruzhouRoutes[1].stopIndex, 16);

  // 3. Hangzhou has 4 arrival/departure routes (Stop 6, 7, 14, 15 -> indices 5, 6, 13, 14)
  const hangzhouRoutes = getCityAssociatedRoutes('hangzhou');
  assert.equal(hangzhouRoutes.length, 4);
  assert.deepEqual(
    hangzhouRoutes.map((r) => [r.stopIndex, r.role]),
    [
      [5, '抵达此地'],
      [6, '由此出发'],
      [13, '抵达此地'],
      [14, '由此出发'],
    ]
  );
});

test('clampMapPanForZoom prevents dragging into blank margins at 1x and enforces strict zoomed bounds', async () => {
  const { clampMapPanForZoom } = await import('./trajectoryMath');

  // At 1x zoom on a 800x720 desktop container, the entire 900x1200 map fits -> pan must clamp to (0, 0)
  const at1x = clampMapPanForZoom(
    { x: -400, y: -350 },
    {
      zoom: 1,
      containerWidth: 800,
      containerHeight: 720,
      viewBoxWidth: 1130,
      viewBoxHeight: 1220,
      contentWidth: 900,
      contentHeight: 1200,
    }
  );
  assert.equal(at1x.x, 0);
  assert.equal(at1x.y, 0);
  assert.equal(at1x.maxPanX, 0);
  assert.equal(at1x.maxPanY, 0);

  // At 2.0x zoom, vertical and horizontal panning unlock strictly up to the zoomed map edges
  const at2x = clampMapPanForZoom(
    { x: -999, y: 999 },
    {
      zoom: 2.0,
      containerWidth: 800,
      containerHeight: 720,
      viewBoxWidth: 1130,
      viewBoxHeight: 1220,
      contentWidth: 900,
      contentHeight: 1200,
    }
  );
  assert.ok(at2x.maxPanX > 150 && at2x.maxPanX < 300);
  assert.ok(at2x.maxPanY > 500 && at2x.maxPanY < 650);
  assert.equal(at2x.x, -at2x.maxPanX);
  assert.equal(at2x.y, at2x.maxPanY);
});

