// Simuliertes Home Assistant für lokale Tests (Panel & Karte ohne echtes HA).
export function makeHass(onUpdate) {
  const plans = {};
  const subs = [];
  const now = () => new Date().toISOString();
  const st = (entity_id, state, attributes = {}) => ({ entity_id, state, attributes, last_changed: now(), last_updated: now() });
  const states = {
    'light.wohnzimmer_decke': st('light.wohnzimmer_decke', 'on', { friendly_name: 'Wohnzimmer Decke', brightness: 200, color_temp_kelvin: 2900 }),
    'light.wohnzimmer_strip': st('light.wohnzimmer_strip', 'on', { friendly_name: 'TV Strip', brightness: 255, rgb_color: [187, 154, 247] }),
    'light.lichterkette': st('light.lichterkette', 'on', { friendly_name: 'Lichterkette', brightness: 230, rgb_color: [255, 110, 200] }),
    'sensor.wohnzimmer_feuchte': st('sensor.wohnzimmer_feuchte', '47', { friendly_name: 'Wohnzimmer Luftfeuchte', unit_of_measurement: '%', device_class: 'humidity' }),
    'sensor.wohnzimmer_co2': st('sensor.wohnzimmer_co2', '612', { friendly_name: 'Wohnzimmer CO2', unit_of_measurement: 'ppm', device_class: 'carbon_dioxide' }),
    'light.stehlampe': st('light.stehlampe', 'off', { friendly_name: 'Stehlampe' }),
    'light.raum_kuche_iotlightstripkuechenboden': st('light.raum_kuche_iotlightstripkuechenboden', 'on', { friendly_name: 'Küchenboden', brightness: 180, rgb_color: [255, 120, 40] }),
    'light.raum_bad_gruppe_bad': st('light.raum_bad_gruppe_bad', 'off', { friendly_name: 'Gruppe Bad' }),
    'switch.raum_zwischenraum_iotshellyzwischenraumlampe': st('switch.raum_zwischenraum_iotshellyzwischenraumlampe', 'on', { friendly_name: 'Zwischenraum Lampe' }),
    'binary_sensor.fenster_wohnzimmer': st('binary_sensor.fenster_wohnzimmer', 'on', { friendly_name: 'Fenster Wohnzimmer', device_class: 'window' }),
    'binary_sensor.fenster_kueche': st('binary_sensor.fenster_kueche', 'off', { friendly_name: 'Fenster Küche', device_class: 'window' }),
    'binary_sensor.tuer_bad': st('binary_sensor.tuer_bad', 'on', { friendly_name: 'Badtür', device_class: 'door' }),
    'binary_sensor.iotpresencewohnzimmer': st('binary_sensor.iotpresencewohnzimmer', 'on', { friendly_name: 'Präsenz Wohnzimmer', device_class: 'occupancy' }),
    'binary_sensor.iotmovementkueche': st('binary_sensor.iotmovementkueche', 'off', { friendly_name: 'Bewegung Küche', device_class: 'motion' }),
    'sensor.wohnzimmer_temperatur': st('sensor.wohnzimmer_temperatur', '21.4', { friendly_name: 'Temperatur Wohnzimmer', unit_of_measurement: '°C', device_class: 'temperature' }),
    'cover.rollo_wohnzimmer': st('cover.rollo_wohnzimmer', 'open', { friendly_name: 'Rollo Wohnzimmer', current_position: 35 }),
    'cover.rollo_kueche': st('cover.rollo_kueche', 'closed', { friendly_name: 'Rollo Küche', current_position: 0 }),
    'binary_sensor.haustuer': st('binary_sensor.haustuer', 'on', { friendly_name: 'Haustür', device_class: 'door' }),
    'media_player.echo_wohnzimmer': st('media_player.echo_wohnzimmer', 'playing', { friendly_name: 'Echo Wohnzimmer', media_artist: 'Daft Punk', media_title: 'Get Lucky', volume_level: 0.35 }),
    'climate.heizung_wohnzimmer': st('climate.heizung_wohnzimmer', 'heat', { friendly_name: 'Heizung Wohnzimmer', hvac_action: 'heating', current_temperature: 21.4 }),
    'remote.raum_wohnzimmer_iotfernseher': st('remote.raum_wohnzimmer_iotfernseher', 'on', { friendly_name: 'Fernseher' }),
  };
  const areas = {
    wohnzimmer: { area_id: 'wohnzimmer', name: 'Raum Wohnzimmer' },
    kueche: { area_id: 'kueche', name: 'Raum Küche' },
    bad: { area_id: 'bad', name: 'Raum Bad' },
  };
  const entities = {
    'light.wohnzimmer_decke': { entity_id: 'light.wohnzimmer_decke', area_id: 'wohnzimmer' },
    'light.wohnzimmer_strip': { entity_id: 'light.wohnzimmer_strip', area_id: 'wohnzimmer' },
    'light.stehlampe': { entity_id: 'light.stehlampe', area_id: 'wohnzimmer' },
    'binary_sensor.iotpresencewohnzimmer': { entity_id: 'binary_sensor.iotpresencewohnzimmer', area_id: 'wohnzimmer' },
    'sensor.wohnzimmer_temperatur': { entity_id: 'sensor.wohnzimmer_temperatur', area_id: 'wohnzimmer' },
    'sensor.wohnzimmer_feuchte': { entity_id: 'sensor.wohnzimmer_feuchte', area_id: 'wohnzimmer' },
    'sensor.wohnzimmer_co2': { entity_id: 'sensor.wohnzimmer_co2', area_id: 'wohnzimmer' },
  };
  const hass = {
    states, areas, entities, devices: {},
    user: { is_admin: true, name: 'Daniel' },
    language: 'de',
    async callWS(msg) {
      switch (msg.type) {
        case 'plan3d/list':
          return { plans: Object.values(plans).map((p) => ({ id: p.id, name: p.name, updated: p.updated || 0 })), can_edit: true };
        case 'plan3d/get':
          if (!plans[msg.plan_id]) throw { code: 'not_found', message: 'Plan nicht gefunden' };
          return { plan: JSON.parse(JSON.stringify(plans[msg.plan_id])) };
        case 'plan3d/save': {
          const p = JSON.parse(JSON.stringify(msg.plan));
          p.updated = Date.now();
          plans[p.id] = p;
          window.__savedCount = (window.__savedCount || 0) + 1;
          setTimeout(() => subs.forEach((cb) => cb({ plan_id: p.id, action: 'saved' })), 5);
          return { plan: p };
        }
        case 'plan3d/delete':
          delete plans[msg.plan_id];
          return null;
        case 'plan3d/upload':
          return { url: msg.data };
        default:
          throw { code: 'unknown_command', message: msg.type };
      }
    },
    connection: {
      subscribeMessage(cb) {
        subs.push(cb);
        return Promise.resolve(() => subs.splice(subs.indexOf(cb), 1));
      },
    },
    async callService(domain, service, data) {
      window.__calls = window.__calls || [];
      window.__calls.push({ domain, service, data });
      const id = data.entity_id;
      const cur = hass.states[id];
      if (cur && service === 'toggle') {
        const next = { ...hass.states, [id]: { ...cur, state: cur.state === 'on' ? 'off' : 'on' } };
        update({ states: next });
      }
    },
    formatEntityState(so) {
      const u = so.attributes?.unit_of_measurement;
      return u ? `${so.state} ${u}` : so.state;
    },
    _plans: plans,
  };
  function update(patch) {
    Object.assign(hass, patch);
    const copy = { ...hass };
    onUpdate(copy);
    return copy;
  }
  hass.__update = update;
  hass.__set = (id, state, attributes = {}) => update({ states: { ...hass.states, [id]: st(id, state, attributes) } });
  return hass;
}

export function samplePlan() {
  const it = (o) => ({ rot: 0, z: 0, entity: null, color: '#8a90a2', ...o });
  return {
    id: 'plan_demo', name: 'Wohnung', schema: 1, settings: { grid: 0.1, theme: 'neon' },
    floors: [{
      id: 'floor_eg', name: 'Erdgeschoss', elevation: 0, wall_height: 2.5, wall_thickness: 0.12, background: null,
      rooms: [
        { id: 'r_wz', name: 'Wohnzimmer', points: [[0, 0], [5.2, 0], [5.2, 4.4], [0, 4.4]], color: '#7aa2f7', area_id: 'wohnzimmer', presence: 'binary_sensor.iotpresencewohnzimmer', cover: 'cover.rollo_wohnzimmer' },
        { id: 'r_ku', name: 'Küche', points: [[5.2, 0], [8.4, 0], [8.4, 3.0], [5.2, 3.0]], color: '#ff9e64', area_id: 'kueche', presence: null, cover: 'cover.rollo_kueche' },
        { id: 'r_zw', name: 'Zwischenraum', points: [[5.2, 3.0], [8.4, 3.0], [8.4, 4.4], [5.2, 4.4]], color: '#9ece6a', area_id: null, presence: null },
        { id: 'r_bad', name: 'Bad', points: [[5.2, 4.4], [8.4, 4.4], [8.4, 7.0], [5.2, 7.0]], color: '#73daca', area_id: 'bad', presence: null },
        { id: 'r_sz', name: 'Schlafzimmer', points: [[0, 4.4], [5.2, 4.4], [5.2, 8.2], [0, 8.2]], color: '#bb9af7', area_id: null, presence: null },
        { id: 'r_ter', name: 'Terrasse', kind: 'terrace', points: [[0, 8.2], [5.2, 8.2], [5.2, 10.6], [0, 10.6]], color: '#e0af68', area_id: null, presence: null },
        { id: 'r_gar', name: 'Garten', kind: 'garden', points: [[5.2, 7.0], [9.6, 7.0], [9.6, 10.6], [5.2, 10.6]], color: '#9ece6a', area_id: null, presence: null },
        { id: 'r_bal', name: 'Balkon', kind: 'balcony', points: [[8.4, 0.2], [9.8, 0.2], [9.8, 2.8], [8.4, 2.8]], color: '#7dcfff', area_id: null, presence: null },
      ],
      items: [
        it({ id: 'i_sofa', kind: 'furniture', type: 'sofa_l', name: 'L-Couch', x: 2.5, y: 3.35, w: 2.7, d: 1.5, h: 0.85, rot: 180, color: '#5b6577' }),
        it({ id: 'i_ct', kind: 'furniture', type: 'coffee_table', name: 'Couchtisch', x: 2.4, y: 2.5, w: 1.1, d: 0.6, h: 0.42, color: '#c49a6c' }),
        it({ id: 'i_lb', kind: 'furniture', type: 'sideboard', name: 'Lowboard', x: 2.4, y: 0.35, w: 1.8, d: 0.4, h: 0.5, color: '#5b6577' }),
        it({ id: 'i_tv', kind: 'furniture', type: 'tv', name: 'Fernseher', x: 2.4, y: 0.32, w: 1.45, d: 0.06, h: 0.84, z: 0.55, color: '#1a1b26', entity: 'remote.raum_wohnzimmer_iotfernseher' }),
        it({ id: 'i_rug', kind: 'furniture', type: 'rug', name: 'Teppich', x: 2.4, y: 2.6, w: 2.6, d: 1.8, h: 0.01, color: '#bb9af7' }),
        it({ id: 'i_pl', kind: 'furniture', type: 'plant', name: 'Pflanze', x: 4.7, y: 0.5, w: 0.5, d: 0.5, h: 1.3, color: '#9ece6a' }),
        it({ id: 'l_wz', kind: 'light', type: 'ceiling', name: 'Wohnzimmer Decke', x: 2.6, y: 2.2, w: 0.45, d: 0.45, h: 0.08, z: 2.41, color: '#d8dce8', glow: '#ffd9a0', entity: 'light.wohnzimmer_decke' }),
        it({ id: 'l_strip', kind: 'light', type: 'strip', name: 'TV Strip', x: 2.4, y: 0.62, w: 1.8, d: 0.03, h: 0.02, z: 0.05, color: '#d8dce8', glow: '#ffd9a0', entity: 'light.wohnzimmer_strip' }),
        it({ id: 'l_steh', kind: 'light', type: 'floor_lamp', name: 'Stehlampe', x: 0.5, y: 3.8, w: 0.35, d: 0.35, h: 1.6, color: '#d8dce8', glow: '#ffd9a0', entity: 'light.stehlampe' }),
        it({ id: 'w_wz', kind: 'window', type: 'window', name: 'Fenster WZ', x: 0, y: 2.0, w: 1.4, d: 0.12, h: 1.3, z: 0.9, rot: 90, color: '#7dcfff', open_style: 'tilt', hinge: 'left', invert: false, entity: 'binary_sensor.fenster_wohnzimmer' }),
        it({ id: 'w_wz2', kind: 'window', type: 'window_tall', name: 'Balkontür', x: 1.0, y: 0, w: 0.9, d: 0.12, h: 2.1, z: 0, rot: 0, color: '#7dcfff', open_style: 'swing', hinge: 'left', invert: false }),
        it({ id: 'k_k', kind: 'furniture', type: 'kitchen', name: 'Küchenzeile', x: 6.8, y: 0.32, w: 3.0, d: 0.6, h: 0.9, color: '#d8dce8' }),
        it({ id: 'k_f', kind: 'furniture', type: 'fridge', name: 'Kühlschrank', x: 8.05, y: 1.4, w: 0.6, d: 0.65, h: 1.85, rot: 270, color: '#d8dce8' }),
        it({ id: 'k_t', kind: 'furniture', type: 'table', name: 'Esstisch', x: 6.6, y: 2.0, w: 1.4, d: 0.8, h: 0.75, color: '#c49a6c' }),
        it({ id: 'k_strip', kind: 'light', type: 'strip', name: 'Küchenboden', x: 6.8, y: 0.66, w: 2.9, d: 0.03, h: 0.02, z: 0.05, color: '#d8dce8', glow: '#ffd9a0', entity: 'light.raum_kuche_iotlightstripkuechenboden' }),
        it({ id: 'k_w', kind: 'window', type: 'window', name: 'Fenster Küche', x: 8.4, y: 1.5, w: 1.0, d: 0.12, h: 1.2, z: 1.0, rot: 270, color: '#7dcfff', open_style: 'tilt', entity: 'binary_sensor.fenster_kueche' }),
        it({ id: 'k_m', kind: 'sensor', type: 'motion', name: 'Bewegung Küche', x: 5.4, y: 0.2, w: 0.08, d: 0.08, h: 0.08, z: 2.0, color: '#73daca', show: 'person', entity: 'binary_sensor.iotmovementkueche' }),
        it({ id: 'z_l', kind: 'light', type: 'ceiling', name: 'Zwischenraum Lampe', x: 6.8, y: 3.7, w: 0.35, d: 0.35, h: 0.08, z: 2.41, color: '#d8dce8', glow: '#ffd9a0', entity: 'switch.raum_zwischenraum_iotshellyzwischenraumlampe' }),
        it({ id: 'b_door', kind: 'door', type: 'door', name: 'Badtür', x: 6.0, y: 4.4, w: 0.85, d: 0.12, h: 2.05, z: 0, rot: 0, color: '#c49a6c', hinge: 'left', invert: true, entity: 'binary_sensor.tuer_bad' }),
        it({ id: 'b_tub', kind: 'furniture', type: 'bathtub', name: 'Badewanne', x: 7.5, y: 6.55, w: 1.7, d: 0.75, h: 0.58, color: '#ffffff' }),
        it({ id: 'b_wc', kind: 'furniture', type: 'toilet', name: 'WC', x: 8.05, y: 5.1, w: 0.38, d: 0.6, h: 0.8, rot: 270, color: '#ffffff' }),
        it({ id: 'b_s', kind: 'furniture', type: 'sink', name: 'Waschbecken', x: 5.6, y: 5.6, w: 0.6, d: 0.45, h: 0.85, rot: 90, color: '#ffffff' }),
        it({ id: 'b_l', kind: 'light', type: 'bulb', name: 'Hue Bloom', x: 5.5, y: 6.7, w: 0.15, d: 0.15, h: 0.15, color: '#d8dce8', glow: '#ffd9a0', entity: 'light.raum_bad_gruppe_bad' }),
        it({ id: 's_bed', kind: 'furniture', type: 'bed', name: 'Bett', x: 2.6, y: 7.1, w: 1.8, d: 2.1, h: 0.9, rot: 180, color: '#8a90a2' }),
        it({ id: 's_wr', kind: 'furniture', type: 'wardrobe', name: 'Schrank', x: 0.4, y: 6.3, w: 2.0, d: 0.6, h: 2.2, rot: 90, color: '#d8dce8' }),
        it({ id: 's_door', kind: 'door', type: 'door', name: 'Tür SZ', x: 4.2, y: 4.4, w: 0.85, d: 0.12, h: 2.05, z: 0, rot: 0, color: '#c49a6c', hinge: 'right' }),
        it({ id: 'h_door', kind: 'door', type: 'front_door', name: 'Haustür', x: 8.4, y: 3.7, w: 1.0, d: 0.12, h: 2.1, z: 0, rot: 90, color: '#c49a6c', hinge: 'left', invert: true, entity: 'binary_sensor.haustuer' }),
        it({ id: 't_door', kind: 'door', type: 'patio_door', name: 'Terrassentür', x: 2.6, y: 8.2, w: 1.1, d: 0.12, h: 2.15, z: 0, rot: 0, color: '#7dcfff', hinge: 'right' }),
        it({ id: 'p_pass', kind: 'door', type: 'passage', name: 'Durchgang', x: 6.8, y: 3.0, w: 1.0, d: 0.12, h: 2.05, z: 0, rot: 0, color: '#8a90a2' }),
        it({ id: 'd_tree', kind: 'furniture', type: 'dragon_tree', name: 'Drachenbaum', x: 4.6, y: 3.9, w: 0.6, d: 0.6, h: 1.8, color: '#9ece6a' }),
        it({ id: 'd_tp', kind: 'furniture', type: 'table_plant', name: 'Tischpflanze', x: 6.6, y: 2.0, w: 0.2, d: 0.2, h: 0.3, z: 0.75, color: '#9ece6a' }),
        it({ id: 's_dog', kind: 'furniture', type: 'dog_bed', name: 'Hundekörbchen', x: 4.3, y: 7.6, w: 0.8, d: 0.6, h: 0.22, rot: 90, color: '#c49a6c' }),
        it({ id: 's_ns', kind: 'furniture', type: 'nightstand', name: 'Nachttisch', x: 1.4, y: 7.9, w: 0.45, d: 0.4, h: 0.5, rot: 180, color: '#c49a6c' }),
        it({ id: 'e_dot', kind: 'furniture', type: 'echo_dot4', name: 'Echo Wohnzimmer', x: 3.1, y: 0.35, w: 0.1, d: 0.1, h: 0.09, z: 0.5, color: '#3b4261', entity: 'media_player.echo_wohnzimmer' }),
        it({ id: 'h_wz', kind: 'furniture', type: 'radiator', name: 'Heizkörper WZ', x: 0.12, y: 2.0, w: 1.0, d: 0.1, h: 0.6, z: 0.15, rot: 90, color: '#e8ebf3', entity: 'climate.heizung_wohnzimmer' }),
        it({ id: 'fb_wz', kind: 'furniture', type: 'window_sill', name: 'Fensterbank', x: 0.12, y: 2.0, w: 1.5, d: 0.22, h: 0.03, z: 0.88, rot: 90, color: '#d8dce8' }),
        it({ id: 't_grill', kind: 'furniture', type: 'gas_grill', name: 'Gasgrill', x: 4.2, y: 10.0, w: 1.25, d: 0.55, h: 1.15, rot: 180, color: '#1f2335' }),
        it({ id: 't_tisch', kind: 'furniture', type: 'round_table', name: 'Terrassentisch', x: 1.6, y: 9.5, w: 1.1, d: 1.1, h: 0.75, color: '#c49a6c' }),
        it({ id: 't_palme', kind: 'furniture', type: 'palm', name: 'Palme', x: 0.5, y: 10.1, w: 0.9, d: 0.9, h: 1.7, color: '#9ece6a' }),
        it({ id: 'l_chain', kind: 'light', type: 'chain', name: 'Lichterkette', x: 1.05, y: 0.8, w: 1.9, d: 1.4, h: 0.03, z: 2.2, color: '#d8dce8', glow: '#ffd9a0', entity: 'light.lichterkette', pts: [[-0.95, 0.7], [-0.95, -0.7], [0.95, -0.7]] }),
        it({ id: 't_pv1', kind: 'furniture', type: 'solar', name: 'PV 1', x: 2.4, y: 10.05, w: 1.75, d: 1.13, h: 0.04, color: '#1e3a6e', tilt: 30 }),
        it({ id: 't_pv2', kind: 'furniture', type: 'solar', name: 'PV 2', x: 4.25, y: 10.05, w: 1.75, d: 1.13, h: 0.04, color: '#1e3a6e', tilt: 30 }),
        it({ id: 's_temp', kind: 'sensor', type: 'climate', name: 'Temperatur', x: 0.15, y: 1.0, w: 0.08, d: 0.08, h: 0.08, z: 1.5, color: '#ff9e64', show: 'value', entity: 'sensor.wohnzimmer_temperatur' }),
      ],
    }],
  };
}
