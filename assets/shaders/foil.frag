#version 300 es
precision highp float;

in vec2 vPlace;
out vec4 fragColor;

uniform sampler2D uCard;
uniform sampler2D uMap;      // from FoilMap.kt: R = foil showing, G = special ink or pattern, B = height
uniform vec2 uTilt;          // where the light is: phone tilt, joystick and finger lean, about -1..1 per axis, y up
uniform vec2 uTurn;          // cosine and sine of how far the phone is turned on its own plane
uniform float uLight;        // how bright the room is, 0..1; only neon ink has a slider for it
uniform vec2 uOffset;        // in mm; a new one for every card shown, so patterns never sit in the same place
uniform vec2 uGrain;         // cosine and sine of the angle at which the card was cut from the foil sheet, also new every time
uniform bool uMarks;         // false when the picture already has the Phyrexian marks in it
uniform float uPeel;         // how far the sticker is pulled off, 0..1; 0 for everything that is not a sticker
uniform int uFoil;           // one of the numbers below

// The sliders in the app (Tuning.kt). 0 is normal, also on the web, which never sets them.
uniform float uStrength;     // -1 is no foil light at all, 1 is twice as strong; the next three count the same way
uniform float uColor;
uniform float uSpeed;        // how fast the light moves with the tilt
uniform float uSize;         // of the pattern
uniform float uWidth;        // of the rainbow, the beams or the lamp
uniform float uAngle;        // radians added to the direction of the light and the pattern

// The Foil enum in Card.kt.
const int NONE = 0, TRADITIONAL = 1, SURGE = 2, GALAXY = 3, ETCHED = 4;
const int METALLIC_INK = 5, SILVER = 6, OIL_SLICK = 7, STEP_AND_COMPLEAT = 8, HALO = 9;
const int CONFETTI = 10, RIPPLE = 11, FRACTURE = 12, DOUBLE_RAINBOW = 13, RAINBOW = 14;
const int TEXTURED = 15, GILDED = 16, NEON_INK = 17, MANA = 18, FIRST_PLACE = 19;
const int DRAGONSCALE = 20, RAISED = 21, SPOTS = 22, METALLIC_LINES = 23, EMBOSSED = 24;
const int INVISIBLE_INK = 25, COSMIC = 26, SINGULARITY = 27, FACET = 28, GOLD = 29;
const int DAZZLE = 30, VAULT = 31, METAL_CARD = 32, AMPERSAND = 33;

const vec2 CARD_MM = vec2(63.0, 88.0);
const vec2 CARD_PIXELS = vec2(672.0, 936.0);

// Set in main.
vec2 vUv;          // the place on the card that shows here, not vPlace where a sticker is curled up
vec2 tilt;         // growing values move patterns towards the raised edge
vec2 angle, aim;   // cosine and sine of uAngle alone, and together with the turn of the phone

vec2 rotated(vec2 v, vec2 by) { return vec2(v.x * by.x - v.y * by.y, v.x * by.y + v.y * by.x); }

// The light stays where it is in the room, so when the phone turns, gradients turn the other way.
vec2 turned(vec2 v) { return rotated(v, aim); }
vec2 inLight(vec2 mm) { return turned(mm - CARD_MM * 0.5) + CARD_MM * 0.5; }

// From the middle of the card, where 1 is its height.
vec2 fromMiddle(vec2 mm) { return turned(mm - CARD_MM * 0.5) / CARD_MM.y; }

// A place on the foil sheet: x runs along its strips and y across them. They lean up to 60 degrees from upright.
vec2 onSheet(vec2 mm) {
    return rotated(rotated(mm - CARD_MM * 0.5, uGrain), angle) / (1.0 + uSize) + uOffset;
}

// The same for patterns that lie straight on the card.
vec2 onPattern(vec2 mm) { return rotated(mm - CARD_MM * 0.5, angle) / (1.0 + uSize) + CARD_MM * 0.5; }

float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

// Darkens a colour that is too bright to show, without changing its hue.
vec3 clipped(vec3 c) { return c / max(1.0, max(c.r, max(c.g, c.b))); }

vec3 tinted(vec3 light) {
    vec3 grey = vec3(luma(light));
    return max(grey + (1.0 + uColor) * (light - grey), 0.0);
}

// How far v is from the nearest multiple of the period.
float centred(float v, float period) { return mod(v + 0.5 * period, period) - 0.5 * period; }

// How fast one channel of the map grows to the right and downwards, between places this many pixels apart.
vec2 rise(vec4 channel, float pixels) {
    vec2 e = pixels / CARD_PIXELS;
    return vec2(dot(texture(uMap, vUv + vec2(e.x, 0)) - texture(uMap, vUv - vec2(e.x, 0)), channel),
                dot(texture(uMap, vUv + vec2(0, e.y)) - texture(uMap, vUv - vec2(0, e.y)), channel));
}
const vec4 GREEN = vec4(0, 1, 0, 0), BLUE = vec4(0, 0, 1, 0);

float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

vec3 rainbow(float t) {
    return 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
}

// How strongly a tiny facet with a random angle catches the light at this tilt.
float glint(float angle, float sharpness) {
    return pow(0.5 + 0.5 * cos(6.28318 * angle), sharpness);
}

// How far a place is from the middle of a long lamp that lies diagonally over the card and sweeps across it with the tilt.
float fromLamp(vec2 at) { return dot(at, vec2(0.80, 0.60)) + dot(tilt, vec2(0.75, -0.65)); }

// Its reflection. slope is how far the surface leans at this point.
float lamp(vec2 mm, vec2 slope, float width) {
    float d = fromLamp(fromMiddle(mm) + slope);
    width *= 1.0 + uWidth;
    return exp(-d * d / (width * width));
}

// Which way that lamp is from here, for things that stand up from the card. y points down.
vec2 towardsLamp(vec2 mm) {
    float d = fromLamp(fromMiddle(mm));
    vec2 way = vec2(-0.80, -0.60) * clamp(d * 3.0, -1.0, 1.0);
    return rotated(way, vec2(aim.x, -aim.y));
}

// Each function below returns how the metal lights up. 1 looks like plain ink.

// Foil the light doesn't fall on: silver, a little darker than white paper.
const float QUIET = 0.80;

// Real foils show their pattern mainly where the light falls and look quiet elsewhere.
vec3 calm(vec3 light, float strength, vec2 mm) {
    return mix(vec3(QUIET), light, strength * (0.25 + 0.75 * lamp(mm, vec2(0.0), 0.40)));
}

// One clean rainbow, violet to red, where the light falls.
vec3 traditional(vec2 mm, vec2 slope) {
    vec2 at = fromMiddle(mm) + slope * 0.6;
    float d = dot(at, vec2(0.20 - 0.45 * tilt.x, 0.98)) + dot(tilt, vec2(0.60, -0.85)) + 0.05 * (noise(mm * 0.05) - 0.5);
    // On first-place foil it is paler and covers the whole card. A wider rainbow needs more room until the next one.
    float width = (uFoil == FIRST_PLACE ? 2.5 : 1.0) * (1.0 + uWidth), period = 1.2 * max(1.0, width);
    float u = centred(d + 0.18, period) / (0.52 * width) + 0.5;
    float inside = smoothstep(-0.20, 0.10, u) * (1.0 - smoothstep(0.95, 1.25, u));
    vec3 color = 0.10 + 1.12 * pow(rainbow(mix(0.20, 1.03, clamp(u, -0.1, 1.1))), vec3(0.9));
    return mix(vec3(QUIET), color, 0.04 + (uFoil == FIRST_PLACE ? 0.46 : uFoil == NEON_INK ? 0.42 : 0.74) * inside);
}

// From the Vault foil: straight upright bands. Each runs through the rainbow and the next one back. However the card is held,
// they only lean a few degrees.
vec3 vault(vec2 mm, vec2 slope) {
    const float BAND = 12.0;
    float lean = 0.14 * clamp(1.6 * tilt.x - 0.8 * uTurn.y, -1.0, 1.0);
    vec2 at = rotated(mm - CARD_MM * 0.5, angle);
    float u = (0.5 * CARD_MM.x + at.x + lean * at.y) / (BAND * (1.0 + uSize)) + slope.x * 0.8 + dot(tilt, vec2(3.4, -0.9));
    // Up and down again, a little rounded where it turns.
    float back = 0.5 - 0.5 * cos(3.14159 * u);
    float along = mix(abs(mod(u, 2.0) - 1.0), 1.0 - back, 0.35);
    vec3 color = 0.12 + 1.12 * pow(rainbow(mix(0.20, 1.00, along)), vec3(0.9));
    return mix(vec3(QUIET), color, 0.26 + 0.44 * lamp(mm, slope, 0.42)) * (1.0 + 0.25 * lamp(mm, slope, 0.25));
}

// Woodland foil: the rainbow of traditional foil in very large, soft spots. Each is x and y of its middle in mm, size and lean.
const vec4 WOODLAND_SPOTS[8] = vec4[8](
    vec4(9.0, 7.0, 1.10, 0.35), vec4(51.0, 13.0, 0.88, 0.10), vec4(26.0, 31.0, 1.00, 0.50), vec4(59.0, 42.0, 1.12, 0.30),
    vec4(3.0, 55.0, 0.85, 0.15), vec4(36.0, 59.0, 1.20, 0.42), vec4(18.0, 84.0, 0.95, 0.20), vec4(56.0, 79.0, 0.82, 0.55));

vec3 spots(vec2 mm, vec2 slope) {
    // Uneven outlines, so they don't look drawn with a compass.
    vec2 p = mm + slope * 20.0 + 5.0 * (vec2(noise(mm * 0.11), noise(mm * 0.11 + 23.0)) - 0.5);
    float show = 0.0, ahead = 0.0;
    for (int i = 0; i < 8; i++) {
        vec4 s = WOODLAND_SPOTS[i];
        vec2 d = p - s.xy;
        float c = cos(s.w), n = sin(s.w);
        d = vec2(c * d.x + n * d.y, c * d.y - n * d.x) / (s.z * (1.0 + uSize) * vec2(15.0, 11.2));
        float spot = 1.0 - smoothstep(0.50, 1.0, length(d));
        if (spot > show) { show = spot; ahead = hash(vec2(float(i), 7.0)) - 0.5; }
    }
    // Each spot faces a slightly different way, so its rainbow is a little ahead or behind.
    vec3 light = traditional(mm, slope + vec2(0.0, 0.70 * ahead));
    return mix(vec3(QUIET), light, 0.04 + 0.96 * show);
}

// Surge foil: long, slanted folds. They shine only where they lean just right for the light, as jagged lines that sweep over the
// folds with the tilt. The last value is how much of the light is a line.
vec4 surge(vec2 mm) {
    vec2 q = onSheet(mm);
    q.y += 1.2 * sin(q.x * 0.05) + 0.4 * sin(q.x * 0.13 + q.y * 0.10);
    // The light is spread over most of the card, and fades out at both ends of the rainbow.
    float d = dot(fromMiddle(mm), vec2(0.92, 0.39)) + dot(tilt, vec2(0.75, -0.65));
    float width = 1.0 + uWidth, period = 1.6 * max(1.0, width);
    float u = centred(d, period) / (0.85 * width) + 0.5;
    float inside = smoothstep(-0.25, 0.12, u) * (1.0 - smoothstep(0.88, 1.25, u));
    // Two sets of folds at a slight angle to each other, so the lines fork and meet again.
    float across = q.y + 6.0 * noise(vec2(q.x * 0.050, q.y * 0.050 + 17.0)) + 1.4 * noise(vec2(q.x * 0.25, q.y * 0.45));
    float folds = 0.47 * noise(vec2(3.0, (across + 0.20 * q.x) * 0.29)) + 0.47 * noise(vec2(29.0, (across - 0.20 * q.x) * 0.33))
                + 0.06 * noise(q * vec2(0.6, 1.6));
    float off = (folds - mix(0.28, 0.72, u)) / 0.060;
    float line = (0.08 + 0.92 * exp(-off * off)) * inside * (0.86 + 0.28 * noise(mm * 7.0));
    vec3 color = 0.04 + 1.25 * pow(rainbow(mix(0.30, 1.05, clamp(u, -0.05, 1.05))), vec3(1.15));
    return vec4(tinted(color), clamp(line * (1.0 + uStrength), 0.0, 1.0));
}

// The colour of one shape of galaxy foil: violet near the lamp, red far from it, and then violet again.
vec3 split(float far) {
    vec3 color = 0.06 + 1.10 * rainbow(mix(0.24, 1.0, (far - 0.22) / 0.72));
    return color * smoothstep(0.02, 0.34, far) * (1.0 - 0.45 * smoothstep(0.85, 1.50, far));
}

// Planets, diamonds, crosses and stars with eight or ten points, about one in every cell.
vec3 shapes(vec2 at, float far) {
    const float CELL = 6.6;
    vec2 g = at / CELL, id = floor(g);
    vec3 light = vec3(0.0);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 c = id + vec2(x, y);
        float r1 = hash(c + 3.0), r2 = hash(c + 44.7), r3 = hash(c + 86.1), kind = hash(c + 131.0);
        vec2 d = (g - c - vec2(r1, r2)) * CELL;
        float r = length(d), size = mix(0.50, 1.25, r3 * r3), inside;
        if (kind < 0.36) inside = step(r, r3 > 0.93 ? 1.8 : size);
        else if (kind < 0.60) inside = step(abs(d.x) + abs(d.y), 0.55 + 0.35 * r3);
        else if (kind < 0.68) inside = step(min(abs(d.x), abs(d.y)), 0.17) * step(r, 0.90);
        else {
            float points = kind < 0.86 ? 8.0 : 10.0, ray = 0.5 + 0.5 * cos(points * atan(d.y, d.x));
            inside = step(r, size * (0.85 + 0.65 * ray * ray));
        }
        float side = step(0.25 * size, dot(d, r1 > 0.5 ? vec2(1.0, 0.0) : vec2(0.0, 1.0)));
        float shine = 0.25 + 0.75 * glint(r2 + 0.9 * tilt.x * (r1 - 0.3) - 0.9 * tilt.y * (r3 - 0.3) + 0.10 * side, 1.0);
        light = mix(light, shine * split(far + 0.44 * (r1 - 0.5) + 0.07 * side), inside);
    }
    return light;
}

// A swirl with a single arm, which turns with the tilt up and down. On one card in three its place is off the card.
float spiral(vec2 at) {
    vec2 d = at - uOffset - CARD_MM * (1.24 * vec2(hash(uOffset + 5.0), hash(uOffset + 46.7)) - 0.12);
    float r = length(d) / 2.9, pixel = hash(at * 7.0 + 31.0);
    float turn = atan(d.y, d.x) / 6.2832 + 1.45 * r + hash(uOffset + 88.1) + 0.8 * tilt.y;
    float arm = smoothstep(0.17, 0.33, abs(fract(turn) - 0.5));
    return step(r, 0.94 + 0.12 * pixel) * step(pixel, 0.76) * smoothstep(pixel, pixel + 0.25, 1.05 * max(arm, 1.0 - smoothstep(0.08, 0.22, r)));
}

// A plain mirror full of small shapes made of pixels.
vec3 galaxy(vec2 mm, vec2 slope) {
    const float PIXEL = 0.22;
    vec2 q = onPattern(mm) + uOffset, at = (floor(q / PIXEL) + 0.5) * PIXEL;
    vec2 p = fromMiddle(mm) + slope * 0.4 + vec2(0.45 + 0.95 * tilt.x, 0.30 - 1.05 * tilt.y);
    float far = length(p * vec2(1.0, 0.6));
    // Neighbouring pixels lean a little differently.
    float uneven = hash(at * 3.0 + 11.0) - 0.5;
    // Single dots, in looser and denser patches, and paler than the shapes.
    vec3 dust = vec3(0.0);
    for (int n = 0; n < 3; n++) {
        vec2 g = rotated(q, vec2(cos(float(n)), sin(float(n)))) / 1.8, c = floor(g) + 97.0 * float(n);
        vec2 d = abs(fract(g) - 0.1 - 0.8 * vec2(hash(c), hash(c + 41.7))) * 1.8;
        float r1 = hash(c + 83.1), r2 = hash(c + 17.3);
        vec3 color = mix(split(far + 0.30 * (r2 - 0.5)), vec3(0.75) * smoothstep(0.10, 0.40, far), 0.35);
        dust = max(dust, step(max(d.x, d.y), 0.15) * step(r1, 0.20 + 1.1 * noise(q * 0.16)) * color * (0.25 + 0.75 * glint(r2 + 0.9 * (tilt.x - tilt.y), 1.0)));
    }
    vec3 light = shapes(at, far + 0.14 * uneven) * (1.0 + 0.5 * uneven);
    light = max(light, dust);
    light = max(light, spiral(at) * split(far + 0.22 * (noise(at * 0.9) - 0.5) + 0.14 * uneven));
    vec3 mirror = mix(vec3(1.0), 0.5 + split(far), 0.16) * (0.76 + 0.42 * exp(-9.0 * far * far));
    return mirror + 1.3 * light;
}

// Cosmic foil has no rainbow. Warm and green ink shifts between yellow-green and orange, the stone flashes pearly white patch by
// patch, and fine ridges with a grey sheen swirl into it. The frame is mirror gold. Both cards have the stone at the same place.
vec3 cosmic(vec3 ink, vec2 mm, vec2 slope) {
    float turn = dot(tilt, vec2(0.75, -0.65)) + 0.10 * dot(fromMiddle(mm), vec2(0.92, 0.39));
    vec2 away = mm - vec2(31.5, 38.8);
    float stone = 1.0 - smoothstep(0.96, 1.01, length(away / vec2(14.9, 20.9)));

    float art = smoothstep(10.0, 13.0, mm.y) * (1.0 - smoothstep(71.0, 72.5, mm.y));
    float warm = art * smoothstep(0.05, 0.30, max(ink.r, ink.g) - ink.b);
    float orange = 0.5 + 0.5 * sin(4.2 * turn - 0.25);
    vec3 shifted = ink * mix(vec3(0.95, 1.22, 0.55), vec3(1.50, 0.90, 0.50), orange);
    vec3 lit = mix(ink, shifted, warm) * (0.66 + 0.50 * lamp(mm, slope, 0.5));

    // The gold mirrors the lit part of the room and the dark one, with a sharp edge between them. What is painted over it is
    // more vivid than the gold.
    float gold = (1.0 - art) * (1.0 - smoothstep(79.0, 80.0, mm.y)) * smoothstep(0.10, 0.28, ink.r - ink.b)
               * (1.0 - smoothstep(0.66, 0.80, 1.0 - ink.b / max(ink.r, 0.01)));
    float room = cos(4.4 * (dot(fromMiddle(mm) + 1.5 * slope, vec2(0.42, 0.30)) + dot(tilt, vec2(1.5, -1.6))) + 0.5);
    float mirror = 0.10 + 0.85 * smoothstep(-0.62, -0.42, room) + 0.75 * (1.0 + uStrength) * pow(max(room, 0.0), 14.0);
    lit = mix(lit, ink * mirror + max(mirror - 1.0, 0.0) * vec3(0.55, 0.45, 0.25), gold);

    // The ridges wind clockwise into the stone, and the light on them follows the same swirl.
    float r = length(away), around = atan(away.y, away.x);
    float ridge = 0.5 + 0.5 * sin(80.0 * around + 6.28318 * (r / 0.50 + 1.2 * noise(mm * 0.16)));
    float swirl = around + 0.11 * r - 2.5 * turn;
    float arms = 0.75 * pow(0.5 + 0.5 * cos(2.0 * swirl + 0.8), 2.0) + 0.25 * (0.5 + 0.5 * cos(7.0 * swirl + 5.0 * noise(mm * 0.10)));
    float past = (turn - 0.06) / 0.30;
    float sheen = (0.08 + 0.92 * arms) * exp(-past * past) * (1.0 - smoothstep(24.0, 30.0, r));
    lit += (1.0 - stone) * art * (1.0 - 0.8 * warm) * sheen * (0.18 + 0.28 * ridge) * (1.0 + uStrength) * vec3(0.92, 0.84, 1.0);

    // Every patch of the stone leans a little differently, and so do the painted facets.
    vec2 q = onPattern(mm) * 0.16 + 0.9 * vec2(noise(mm * 0.40), noise(mm * 0.40 + 23.0));
    float lean = 0.70 * noise(q + 7.0) + 0.30 * noise(q * 3.1 + 41.0);
    float off = (turn - 0.20 + 0.50 * (lean - 0.5) + 0.8 * slope.x) / 0.12;
    float flash = stone * exp(-off * off);
    // A patch is blue and violet before and after it goes white.
    vec3 pearl = mix(mix(vec3(0.35, 0.62, 0.95), vec3(0.72, 0.58, 0.95), smoothstep(-0.6, 0.6, off)), vec3(1.0, 0.98, 0.95), smoothstep(0.45, 0.95, flash));
    float crease = smoothstep(0.20, 0.60, noise(mm * vec2(0.9, 0.7) + 2.0 * q));
    return mix(lit, pearl * (0.55 + 0.45 * smoothstep(0.05, 0.60, luma(ink))) + 0.12 * lit, flash * (0.50 + 0.45 * crease));
}

// Singularity foil: waves with pointed ends that curl clockwise into the black hole of the only card with it, laid over each
// other. They stay in place; the tilt turns a rainbow around the hole, and each wave shows it a little shifted.
vec3 singularity(vec2 mm, vec2 slope) {
    vec2 d = (mm - vec2(31.4, 38.1)) / (1.0 + uSize);
    float depth = log(length(d) / 18.0 + 0.01), turn = atan(d.y, d.x);
    float shift = 0.0, inside = 0.0, rim = 0.0, grain = 0.5;
    for (float i = 0.0; i < 42.0; i++) {
        float size = hash(vec2(i, 3.0)), reach = 1.6 + 2.2 * hash(vec2(i, 7.0));
        float along = mod(turn - 3.5803 * i, 6.28318) / reach;
        if (along > 1.0) continue;
        float wide = (0.012 + 0.075 * size * size) * 4.0 * along * (1.0 - along) * (1.3 - 0.6 * along);
        float across = depth + 0.24 * reach * (along - 1.0) - 0.68 * fract(0.7549 * i) + 0.12;
        float edge = wide - abs(across), here = smoothstep(0.0, 0.006, edge);
        shift = mix(shift, hash(vec2(i, 11.0)) - 0.5, here);
        inside = mix(inside, 1.0, here);
        rim = max(rim * (1.0 - here), (1.0 - smoothstep(0.0, 0.007, abs(edge - 0.003))) * smoothstep(0.0, 0.01, wide));
        grain = mix(grain, noise(vec2(160.0 * across, 3.0 * along) + 9.0 * i), here);
    }
    // The streaks across the hole flash in short pieces.
    float streak = 1.0 - smoothstep(-0.06, -0.03, depth);
    shift = mix(shift, 1.4 * (noise(vec2(0.45 * mm.x + 0.5 * mm.y, 5.0)) - 0.5), streak);
    inside = max(inside, streak);
    float angle = turn + 4.5 * (tilt.x - tilt.y) + slope.x - slope.y + 3.0 * shift;
    float lit = inside * smoothstep(-1.3, 0.6, cos(2.0 * angle + 9.0 * shift)) * (0.75 + 0.5 * grain);
    float hue = angle / 6.28318;
    vec3 color = 0.18 + 1.05 * rainbow(hue + 0.07 * sin(6.28318 * (hue - 0.67)));
    color = max(color, 0.55 * color.g);
    return mix(vec3(0.70), color, 0.45 + 0.50 * max(inside, rim)) * (0.50 + 0.18 * inside + 0.80 * max(lit, 1.1 * rim));
}

// The hole and the name of that card lie under clear gloss: the lamp shows as a small, sharp spot, and the black stays black.
vec3 wetBlack(vec2 mm, float grey) {
    float hole = 1.0 - smoothstep(18.5, 19.0, length(mm - vec2(31.4, 38.1)));
    float name = step(66.5, mm.y) * step(mm.y, 74.0);
    vec2 spot = fromMiddle(mm) - vec2(0.08, -0.17) + vec2(1.3, -1.3) * tilt;
    float far = length(spot) + 0.010 * noise(mm * 0.25), glow = exp(-60.0 * far * far);
    return max(hole, name) * (1.0 - smoothstep(0.02, 0.05, grey)) * (0.75 * (1.0 - smoothstep(0.022, 0.060, far)) + 0.16 * glow + 0.02) * vec3(1.0, 0.98, 0.95);
}

// Grainy metallic paint that sparkles.
vec3 etched(vec2 mm, vec2 slope) {
    vec2 at = onPattern(mm);
    float grain = noise(at * 4.5) + 0.6 * noise(at * 9.0 + 31.0);
    float sparkle = glint(grain * 1.7 + dot(tilt, vec2(1.1, -1.0)), 5.0);
    vec3 tint = mix(vec3(1.0), 0.3 + 1.2 * rainbow(grain + dot(inLight(mm), vec2(0.01)) + tilt.x), 0.35);
    return tint * (0.62 + 0.7 * lamp(mm, slope, 0.35) + 1.5 * sparkle * (0.35 + lamp(mm, slope, 0.6)));
}

// Metallic ink: the ink's own colour, brightening where the lamp hits.
float metallicInk(vec2 mm, vec2 slope) {
    // The light takes longer to cross the thin lines on Japanese cards.
    vec2 fast = tilt;
    if (uFoil == METALLIC_LINES) tilt *= 0.45;
    float grain = 0.12 * (noise(mm * 7.0) - 0.5);
    float ink = 0.48 + grain + 1.6 * lamp(mm, slope * 1.5, uFoil == METALLIC_LINES ? 0.28 : 0.20) + 0.55 * lamp(mm, slope, 0.55);
    tilt = fast;
    return ink;
}

// Silver sheet with a brushed grain, without any colour.
vec3 silver(vec2 mm, vec2 slope) {
    vec2 at = onPattern(mm);
    float grain = 0.22 * (noise(at * vec2(1.2, 9.0)) - 0.5) + 0.16 * (noise(at * 8.0) - 0.5);
    return vec3(0.72 + grain + 1.25 * lamp(mm, slope, 0.35));
}

// Light added by an oil slick card: a few narrow upright beams, each of which changes colour from top to bottom.
vec3 oilSlick(vec2 mm, vec2 slope) {
    vec2 p = inLight(mm);
    float x = p.x + slope.x * 14.0 + 1.5 * sin(p.y * 0.05) + tilt.x * 75.0;
    vec3 sum = vec3(0.0);
    for (int i = 0; i < 3; i++) {
        float n = float(i);
        float at = i == 0 ? 20.0 : i == 1 ? 32.0 : 60.0;
        float width = i == 0 ? 3.4 : i == 1 ? 1.8 : 2.4;
        width *= 1.0 + uWidth;
        float strength = i == 0 ? 1.0 : i == 1 ? 0.30 : 0.55;
        float d = centred(x - at, 72.0);
        float beam = exp(-d * d / (width * width));
        beam *= 0.35 + 0.65 * noise(vec2(n * 9.0 + tilt.y * 2.0, p.y * 0.05 + tilt.y * 3.0));
        float hue = 0.80 - 0.32 * n + p.y * 0.0045 + d * 0.010 + tilt.y * 0.9;
        sum += strength * beam * pow(rainbow(hue), vec3(1.7));
    }
    float grain = 0.75 + 0.5 * noise(mm * 6.0);
    return sum * grain + 0.05 * lamp(mm, slope, 0.35);
}

vec3 stepAndCompleat(vec2 mm, vec2 slope) {
    return mix(vec3(0.62), traditional(mm, slope), 0.30);
}

vec3 markLight(float turn, float hue) {
    float lit = smoothstep(0.45, 0.95, glint(turn + dot(tilt, vec2(0.55, -0.50)), 1.0));
    return (0.05 + 0.43 * lit) * (1.0 + uStrength) * tinted(pow(rainbow(hue), vec3(1.3)));
}

// The Phyrexian mark, a circle with a line through it that ends in points, in staggered rows. Each shines in a single colour.
vec3 phyrexianMarks(vec2 mm) {
    mm = onPattern(mm) + uOffset;
    vec2 cell = vec2(12.38, 7.80);
    float row = floor(mm.y / cell.y);
    float other = mod(row, 2.0);
    vec2 at = vec2(mm.x + 0.5 * cell.x * other, mm.y);
    vec2 id = vec2(floor(at.x / cell.x), row);
    vec2 p = at - (id + 0.5) * cell;
    float ring = abs(length(p) - 1.55) - 0.31;
    float line = abs(p.x) - 0.29 * min(1.0, (3.15 - abs(p.y)) / 0.8);
    line = max(line, abs(p.y) - 3.05);
    float mark = 1.0 - smoothstep(-0.05, 0.09, min(ring, line));
    // Rows take turns: green to yellow, then orange to pink.
    return mark * markLight(hash(id + 11.0), mix(0.70, 0.92, other) + 0.14 * hash(id + 67.0));
}

// The same light on marks that are in the picture already. The green of the map says where they are.
vec3 printedMarks(vec2 mm) {
    return 1.3 * texture(uMap, vUv).g * markLight(2.5 * noise(mm * 0.11 + 7.0), 0.70 + 0.36 * noise(mm * 0.13 + 31.0));
}

// Swirls like marbled paper: how far across its lines a place lies. Pushing whole rows and columns along in turn bends straight
// lines without ever closing them to a loop.
float swirl(vec2 mm) {
    vec2 p = mm;
    p.y += 46.0 * noise(vec2(p.x * 0.040, 3.0));
    p.x += 42.0 * noise(vec2(p.y * 0.036, 17.0));
    p.y += 34.0 * noise(vec2(p.x * 0.046, 41.0));
    p.x += 16.0 * noise(vec2(p.y * 0.070, 59.0));
    return p.y + 0.25 * p.x;
}

// Lines that follow the swirls. Each shines at its own tilt, which changes smoothly from one to the next, and so does the
// colour, only much more slowly. The last value is how much of the light is a line.
vec4 halo(vec2 mm) {
    float across = swirl(onSheet(mm)), turn = dot(tilt, vec2(0.7, -0.6));
    float moment = across * 0.020 + 1.10 * noise(vec2(across * 0.40, 7.0)) + 0.45 * noise(vec2(across * 1.9, 47.0));
    float shine = glint(moment / (1.0 + uWidth) + 1.2 * turn, 3.0) * (0.75 + 0.50 * noise(mm * vec2(3.0, 7.0)));
    vec3 color = 0.14 + rainbow(0.55 * dot(fromMiddle(mm), vec2(0.35, 0.94)) + across * 0.007 + 0.8 * turn);
    return vec4(tinted(color), clamp((0.05 + 0.85 * shine) * (1.0 + uStrength), 0.0, 1.0));
}

// A pile of confetti: round flakes of one size, one over the other. Each has almost one colour, some much like those around them.
vec3 confetti(vec2 mm) {
    const int FLAKES = 5;
    const float WIDTH = 0.62;
    vec2 at = onSheet(mm) / WIDTH, id = floor(at - 0.5), flake = id, middle = at;
    float top = -1.0;
    // The flakes that start in a square as wide as they are reach half as far over its sides. The one on top is seen.
    for (int n = 0; n < 4 * FLAKES; n++) {
        vec2 square = id + vec2(n & 1, (n >> 1) & 1), c = square + 211.0 * float(n >> 2);
        vec2 p = square + vec2(hash(c), hash(c + 57.0));
        float height = hash(c + 91.0);
        if (height > top && length(at - p) < 0.5) { top = height; flake = c; middle = p; }
    }
    // The place of its middle on the card.
    mm += WIDTH * (1.0 + uSize) * rotated(rotated(middle - at, vec2(angle.x, -angle.y)), vec2(uGrain.x, -uGrain.y));
    float r1 = hash(flake + 31.0), r2 = hash(flake + 73.0), around = noise(middle * 0.18 + 5.0);
    float way = r1 < 0.35 ? 2.0 * around + 0.2 * r2 : r2;
    vec2 lean = vec2(cos(6.28318 * way), sin(6.28318 * way));
    float turn = 1.7 * way + 1.5 * dot(tilt, lean) + 0.010 * dot(inLight(mm), lean);
    float edge = 0.20 * r2 * smoothstep(0.05, 0.45, dot(at - middle, lean));
    vec3 tint = mix(vec3(1.0), 0.3 + 1.25 * rainbow(1.5 * around + 0.45 * r1 + 0.5 * turn + edge), 0.60);
    vec3 light = tint * (0.55 + 1.9 * glint(turn, 4.0)) * (0.8 + 0.45 * lamp(mm, vec2(0.0), 0.6));
    return calm(light, 0.40, mm);
}

// Circles that spread from the points of a square grid and join where they meet. grown is how far they are, from 0 to 1 and
// over again. Returns how many mm away the closest one is.
float spreading(vec2 mm, float grown) {
    // The size of the squares, and how far their middle is from the corners.
    const float CELL = 52.0, FARTHEST = 36.8, ROUNDING = 1.2;
    vec2 at = mod(mm, CELL), lean = vec2(0.0);
    float sum = 0.0;
    for (int i = 0; i < 4; i++) {
        vec2 to = at - CELL * vec2(i & 1, i >> 1);
        float far = length(to), near = exp(-far / ROUNDING);
        sum += near;
        lean += near * to / max(far, 0.01);
    }
    // How far the nearest point is, without a crease halfway between two.
    float far = -ROUNDING * log(sum);
    return abs(centred(far - FARTHEST * grown, FARTHEST)) / max(length(lean) / sum, 0.45);
}

// Round specks of glitter that come and go with the tilt. full is how many there are. The second value is a random number for
// the speck.
vec2 dust(vec2 mm, float cell, float full, float travel) {
    vec2 g = mm / cell, id = floor(g);
    float r1 = hash(id), r2 = hash(id + 31.3), r3 = hash(id + 77.9);
    float speck = 1.0 - smoothstep(0.25, 0.55, length(g - id - 0.35 - 0.3 * vec2(r1, r2)) + 0.15 * r2);
    return vec2(speck * step(r3, full) * (0.35 + 0.65 * glint(r1 + 3.0 * travel, 1.5)), r2);
}

// Two layers of spreading circles, half a square apart. Each part of the card runs through the rainbow with the tilt and then
// goes dark. The last value is how much of the light is a circle.
vec4 ripple(vec2 mm) {
    vec2 q = onPattern(mm) + uOffset;
    float travel = dot(tilt, vec2(0.8, -0.75));
    // On every card the circles start at another size and in other colours.
    float grown = 1.2 * travel + hash(uOffset);
    float away = min(spreading(q, grown), spreading(q + vec2(0.0, 26.0), grown + 0.58)) / (1.0 + uWidth);
    // Dense glitter in the middle, which falls apart into specks towards the edges.
    float core = exp(-away * away / 2.6), around = exp(-pow(away / 2.9, 1.5));
    vec2 coarse = dust(rotated(mm, vec2(0.80, 0.60)), 0.40, 0.75 * around, travel);
    vec2 fine = dust(rotated(mm, vec2(0.92, -0.39)), 0.26, around, travel);
    float line = 0.32 * core * (0.6 + 0.8 * noise(mm * 6.5)) + max(coarse.x, fine.x) + 0.07 * around;
    float turn = centred(dot(fromMiddle(mm), vec2(0.85, 0.60)) + 0.45 * noise(q * 0.05) + 1.6 * travel + 0.6 * (hash(uOffset + 9.0) - 0.5), 1.5) / 1.1 + 0.5;
    turn += 0.30 * (fine.y - 0.5) * (1.0 - core);
    line *= 0.08 + 0.92 * smoothstep(-0.15, 0.10, turn) * (1.0 - smoothstep(0.90, 1.15, turn));
    vec3 color = 0.04 + 1.25 * pow(rainbow(mix(1.05, 0.28, clamp(turn, 0.0, 1.0))), vec3(1.15));
    return vec4(tinted(color), clamp(line * (1.0 + uStrength), 0.0, 1.0));
}

// Broken glass: small pointed shards with a few round chips between them. Most are grey, and some flash in one colour.
vec3 fracture(vec2 mm) {
    const float CELL = 2.8, CHIPS = 3.4;
    vec2 at = onSheet(mm), g = at / CELL, id = floor(g), shard = id, middle = g;
    float near = 9.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 c = id + vec2(x, y), p = c + vec2(hash(c), hash(c + 31.0));
        float d = length(g - p);
        if (d < near) { near = d; shard = c; middle = p; }
    }
    // Cuts from side to side make the pieces pointed.
    vec2 owner = shard;
    for (int i = 0; i < 3; i++) {
        float n = float(i), a = 1.05 * (n + hash(owner + 7.0 * n + 3.0));
        float across = dot(g - middle, vec2(cos(a), sin(a))) + 0.30 * (hash(owner + 11.0 * n + 5.0) - 0.5);
        shard += step(0.0, across) * vec2(37.0 + 20.0 * n, 91.0 - 13.0 * n);
    }
    vec2 h = at / CHIPS + 0.37, chip = floor(h);
    float r = hash(chip + 401.0);
    vec2 place = 0.2 + 0.6 * vec2(hash(chip + 419.0), hash(chip + 433.0));
    if (length(h - chip - place) * CHIPS < mix(0.30, 0.62, fract(r * 7.0)) && r < 0.6) shard = chip + 701.0;

    float r1 = hash(shard + 71.0), r2 = hash(shard + 13.0), r3 = hash(shard + 47.0);
    vec2 lean = vec2(cos(6.28318 * r1), sin(6.28318 * r1));
    float flash = smoothstep(0.80, 0.98, glint(r2 + 1.3 * dot(tilt, lean) + 0.006 * dot(inLight(mm), lean), 1.0));
    // Neighbours are much alike in colour, and the whole card runs through the rainbow.
    vec3 color = 0.15 + 1.1 * rainbow(0.30 * r3 + 0.9 * dot(fromMiddle(mm), vec2(0.35, 0.94)) + dot(tilt, vec2(0.7, -0.6)));
    return vec3(mix(0.50, 1.12, r3)) + flash * color * (0.55 + 0.55 * lamp(mm, vec2(0.0), 0.5));
}

// Broken glass in larger pieces, for logos.
vec3 brokenGlass(vec2 mm, vec2 slope) {
    vec2 g = onSheet(mm) / 4.2, id = floor(g), owner = id;
    float near = 9.0, second = 9.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 c = id + vec2(x, y);
        float d = length((g - c - vec2(hash(c), hash(c + 31.0))) * vec2(1.0, 0.8));
        if (d < near) { second = near; near = d; owner = c; } else if (d < second) second = d;
    }
    float r1 = hash(owner + 71.0), r2 = hash(owner + 13.0);
    float turn = r1 + dot(tilt, vec2(0.6 + r2, -1.4 + r2)) + 0.012 * dot(inLight(mm), vec2(r2, r1));
    float edge = 1.0 - smoothstep(0.02, 0.07, second - near);
    vec3 tint = mix(vec3(1.0), 0.3 + 1.25 * rainbow(turn + r2), 0.45);
    return tint * (0.55 + 1.0 * glint(turn, 2.5)) * (0.75 + 0.5 * lamp(mm, slope, 0.5)) + 0.20 * edge;
}

// Where a rainbow over the whole card is read. The Size slider stretches it.
vec2 onRainbow(vec2 mm, vec2 slope) { return turned(mm - CARD_MM * 0.5) / (1.0 + uSize) + CARD_MM * 0.5 + slope * 60.0; }

// Two narrow, nearly upright bands half a card apart. Each runs through the rainbow along its length. The last value is how much
// of the light is a band.
vec4 doubleRainbow(vec2 mm) {
    const float APART = 33.0;
    vec2 at = turned(mm - CARD_MM * 0.5) / (1.0 + uSize);
    float x = at.x + (0.12 + 0.12 * tilt.x) * at.y + 1.5 * (noise(mm * 0.06) - 0.5) + dot(tilt, vec2(36.0, -14.0));
    float d = centred(x, APART), which = mod(floor(x / APART + 0.5), 2.0);
    float width = 4.0 * (1.0 + uWidth);
    float band = 0.9 * exp(-d * d / (width * width)) + 0.12 * exp(-d * d / (6.0 * width * width));
    vec3 color = 0.04 + 1.25 * pow(rainbow(0.30 + 0.0125 * at.y + 0.35 * which + 0.018 * d - 0.5 * tilt.y), vec3(1.15));
    return vec4(tinted(color), clamp(band * (0.94 + 0.12 * noise(mm * 7.0)) * (1.0 + uStrength), 0.0, 1.0));
}

// Like traditional foil, with stronger colours.
vec3 vivid(vec2 mm, vec2 slope) {
    vec2 at = onRainbow(mm, slope);
    float phase = dot(at, vec2(0.014, 0.009)) + dot(tilt, vec2(1.2, -0.95));
    return (0.38 + 1.1 * rainbow(phase)) * (0.62 + 1.2 * lamp(mm, slope, 0.45));
}

// Fine raised ribs, like the lines of a fingerprint, mixed from small patches that each have ribs of their own. Returns how much
// the card leans here, from -1 on one side of a rib to 1 on the other.
float ribs(vec2 mm, vec2 across) {
    const float PATCH = 0.95, SPACING = 0.38;
    vec2 g = mm / PATCH, id = floor(g);
    vec2 wave = vec2(0.0);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 c = id + vec2(x, y);
        vec2 to = g - c - vec2(hash(c + 5.1), hash(c + 63.7));
        float phase = 6.28318 * (dot(to, across) * PATCH / SPACING + hash(c + 29.3));
        wave += max(1.0 - dot(to, to) / 1.4, 0.0) * vec2(cos(phase), sin(phase));
    }
    return wave.x / max(length(wave), 0.25);
}

// Textured foil: one broad rainbow and a silver shine, broken up where the ribs are deep. flow is the direction of the ribs as
// twice its angle, longer for deeper ribs: 0.3 is smooth metal and 0 is matte. The last value is how much of the light is foil.
vec4 textured(vec2 mm, vec2 flow) {
    float turn = 0.5 * atan(flow.y, flow.x), depth = smoothstep(0.30, 0.95, length(flow));
    vec2 across = vec2(-sin(turn), cos(turn));
    float rib = ribs(mm / (1.0 + uSize), across);
    float speck = noise(mm * 3.6) * noise(mm * 7.0 + 9.0) * 4.0;
    vec2 toLight = vec2(0.16, 0.98), lean = turned(across) * rib * depth;
    float width = 1.0 + uWidth, period = 1.7 * max(1.0, width);
    float d = dot(fromMiddle(mm) + (0.06 + 0.05 * speck) * lean, toLight) + dot(tilt, vec2(0.75, -1.05));

    float u = centred(d + 0.10, period) / (0.44 * width) + 0.5;
    float inside = smoothstep(-0.30, 0.25, u) * (1.0 - smoothstep(0.75, 1.40, u));
    u = clamp(u, 0.0, 1.05);
    vec3 color = 0.03 + 1.28 * pow(rainbow(mix(0.40, 1.01, u) + 0.07 * sin(3.14159 * min(u * u, 1.0))), vec3(1.2));
    color = mix(color, vec3(0.95, 0.88, 0.62), 0.36 * depth);
    float flank = smoothstep(-0.9, 0.9, rib * sign(dot(turned(across), vec2(0.45, 0.89))));
    float relief = mix(1.0, (0.10 + 1.05 * flank) * (0.60 + 0.50 * speck), depth);

    float shine = 0.85 * exp(-pow(centred(d + 0.80, period) / (0.20 * width), 2.0)) + 0.10 * depth;
    shine *= mix(0.55, flank * (0.5 + 0.6 * speck), depth);
    float beam = mix(0.80, 1.0, depth) * inside * relief;
    vec3 silver = vec3(0.98, 0.92, 0.82);

    float matte = 1.0 - smoothstep(0.06, 0.20, length(flow));
    float grain = 0.40 * noise(mm * 5.0) + 0.35 * noise(rotated(mm, vec2(0.80, 0.60)) * 8.5) + 0.25 * noise(rotated(mm, vec2(0.28, 0.96)) * 13.0);
    float wide = exp(-pow(centred(d + 0.72, period) / (0.27 * width), 2.0));
    shine = mix(shine, (0.03 + 0.97 * wide) * (0.30 + 0.75 * smoothstep(0.32, 0.74, grain)), matte);
    silver = mix(silver, vec3(1.75, 1.85, 2.05), matte);
    beam *= 1.0 - 0.90 * matte;
    // Without light it is darker than print.
    float all = beam + shine + 0.50 * matte;
    return vec4(tinted((color * beam + silver * shine) / max(all, 0.001)), clamp(all * (1.0 + uStrength), 0.0, 1.0));
}

// Facet foil: large chunks that each lean their own way and reflect plain white light, faintly under the print and strongly on
// the shards over it. Only the white rims on some shards have normal foil.
// The green of the map is 8 to 108 on a rim, for the way it faces, and from 128 up on a shard, a number for each.
vec3 facet(vec3 ink, vec2 mm, float open) {
    // Numbers can't be blended, so this looks at the four nearest pixels one by one.
    vec2 at = vUv * vec2(textureSize(uMap, 0)) - 0.5, part = fract(at);
    float face = 0.0, rim = 0.0, number = 0.0, facing = 0.0, most = 0.0, widest = 0.0;
    for (int i = 0; i < 4; i++) {
        ivec2 next = ivec2(i & 1, i >> 1);
        vec2 near = mix(1.0 - part, part, vec2(next));
        float w = near.x * near.y;
        float g = 255.0 * texelFetch(uMap, clamp(ivec2(floor(at)) + next, ivec2(0), textureSize(uMap, 0) - 1), 0).g;
        if (g > 118.0) { face += w; if (w > most) { most = w; number = g; } }
        else if (g > 4.0) { rim += w; if (w > widest) { widest = w; facing = (g - 8.0) * 0.0628318; } }
    }

    // The chunk this place is in. On the shards they end where the shard does.
    vec2 q = onPattern(mm) / (face > 0.5 ? 9.0 : 8.0) + 0.37 * number, cell = floor(q), chunk = cell, centre = vec2(0.0);
    float nearest = 9.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 c = cell + vec2(x, y), d = c + vec2(hash(c), hash(c + 31.7)) - q;
        if (dot(d, d) < nearest) { nearest = dot(d, d); chunk = c; centre = d; }
    }
    vec2 lean = vec2(hash(chunk + 5.3), hash(chunk + 71.9)) - 0.5;
    float glow = 0.5 + 0.5 * cos(6.28318 * (hash(chunk + 17.1) + 1.3 * dot(tilt, normalize(lean + 0.001))) + 5.0 * dot(fromMiddle(mm), lean));

    // Under the print every chunk is a slightly dull concave mirror, with a soft spot of light that drifts slowly inside it.
    vec2 inside = turned(rotated(-centre, vec2(angle.x, -angle.y)));
    vec2 image = inside + 1.1 * fromMiddle(mm) + 0.55 * lean + 1.3 * vec2(tilt.x, -tilt.y);
    float circle = (1.0 - smoothstep(0.04, 0.52, length(image) / (1.0 + uWidth))) * (1.0 + uStrength);
    circle *= 0.20 + 0.80 * lamp(mm, vec2(0.0), 0.34);
    vec3 card = ink * (0.84 + (0.06 + 0.16 * open) * glow) * (1.0 + 0.35 * open * circle);
    card = mix(card, vec3(0.88, 0.85, 0.81), min(0.38 * circle + 0.12 * lamp(mm, vec2(0.0), 0.42), 1.0));

    // The pieces of a shard are glossy: their spots are larger, brighter and slightly crumpled, and they lean further.
    float crumple = noise(mm * vec2(0.55, 1.1) + number) + 0.5 * noise(mm * vec2(1.6, 3.2)) - 0.75;
    vec2 spot = inside + 1.1 * fromMiddle(mm) + 1.1 * lean + 1.5 * vec2(tilt.x, -tilt.y);
    float mirror = (1.0 - smoothstep(0.12, 0.66, (length(spot) + 0.10 * crumple) / (1.0 + uWidth))) * (1.0 + uStrength);
    vec3 shard = clipped(ink * (0.82 + 0.62 * glow));
    shard = mix(shard, vec3(1.0, 0.94, 0.90), min(0.84 * mirror * (0.92 + 0.14 * crumple), 1.0));

    // The rims are white print under normal foil.
    vec2 away = vec2(cos(facing), sin(facing));
    float turn = fromLamp(fromMiddle(mm)) + 0.45 * dot(tilt, away) + 0.05 * noise(mm * 0.3);
    vec3 edge = mix(vec3(0.22) + 0.95 * rainbow(1.25 * turn + 0.35), vec3(1.0, 0.98, 0.95), 0.9 * glint(0.9 * turn, 4.0));
    return mix(mix(card, shard, face), clipped(tinted(edge)), rim);
}

// Dazzle foil: round dots in staggered rows. Each has its own colour and angle, so only a few are bright at a time.
vec3 dots(vec2 mm) {
    vec2 g = onPattern(mm) / 0.81;
    float row = floor(g.y);
    g.x += 0.5 * mod(row, 2.0);
    vec2 id = vec2(floor(g.x), row);
    float disc = 1.0 - smoothstep(0.30, 0.46, length(fract(g) - 0.5));
    float r1 = hash(id + 5.0), r2 = hash(id + 49.0), a = 6.28318 * hash(id + 87.0);
    float turn = r1 + 1.6 * dot(tilt, vec2(cos(a), sin(a))) + 0.012 * dot(inLight(mm), vec2(0.6, 0.8));
    return disc * (0.04 + glint(turn, 13.0)) * (1.0 + uStrength) * tinted(mix(vec3(1.0), rainbow(r2 + 0.3 * turn), 0.70));
}

// Gold with a coarse glitter.
float glitter(vec2 mm) {
    vec2 at = onPattern(mm);
    float grain = noise(at * 5.0 + 3.0) + 0.7 * noise(at * 11.0 + 31.0);
    return glint(grain * 1.9 + dot(tilt, vec2(1.2, -1.0)), 6.0);
}

// A sheet of dark metal with the picture engraved in it.
vec3 metalCard(float grey, vec2 mm, vec2 slope) {
    float brushed = 0.05 * (noise(mm * vec2(0.9, 14.0)) - 0.5);
    vec3 metal = mix(vec3(0.085, 0.080, 0.070), vec3(0.60, 0.56, 0.47), smoothstep(0.03, 0.95, grey));
    float shine = 0.72 + brushed * 3.0 + 0.95 * lamp(mm, slope * 0.6, 0.30) - 0.9 * dot(slope, vec2(0.45, 0.85));
    shine = max(0.72 + (1.0 + uStrength) * (shine - 0.72), 0.0);
    return metal * shine + 0.05 * (1.0 + uStrength) * lamp(mm, slope, 0.35) + brushed * 0.4;
}

float vividness(vec3 c) { return max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b)); }

// Dragonscale and mana foil lean to the right and to the left in turn, like an upright wave, and shine where they lean towards
// the light: in pairs of upright beams around each crest and trough. Tilting moves the beams of a pair apart until they meet
// those of the next. The light falls in a little differently further down, so a pair closes at one end first, as an arch.
vec3 arches(vec2 mm, float pattern) {
    // From one crest to the next trough, and the place of a crest.
    float lane = 24.5 * (1.0 + uSize), crest = 0.68 * CARD_MM.x;
    // The scales lie at another angle than the net between them, so the beams jump at their edges.
    float t = abs(centred(mm.x + 0.5 * pattern - crest, 2.0 * lane)) / lane, down = mm.y / CARD_MM.y - 0.5;
    // The crests and troughs are a little flat, which makes the arches round at the top.
    float wave = cos(3.14159 * t), lean = mix(wave, sin(1.5708 * wave), 0.4) - 0.30 * (down + tilt.y);
    float d = (lean - 1.05 * sin(3.4 * tilt.x - 0.80)) / (0.15 * (1.0 + uWidth)), beam = exp(-d * d);
    vec3 color = pow(rainbow(0.88 + 0.75 * down - 0.30 * d + 2.0 * tilt.y), vec3(1.5));
    return 0.80 * (1.0 + uStrength) * tinted(beam * (color + 0.12 * beam));
}

// Quiet, fine-grained silver between the beams.
vec3 grainySilver(vec2 mm, vec2 slope) {
    return vec3(QUIET + 0.10 * (noise(mm * 9.0) - 0.5) + 0.12 * lamp(mm, slope, 0.45));
}

// How the edges of the varnish lean: away from where it is thickest.
vec2 varnishLean() { return -rise(GREEN, 1.2); }

// Clear varnish, from the green of the map. It stands up from the card: the edges that face the lamp are light, and those that
// turn away are in shade. It lights up where the foil under it does, in the same colour.
vec3 varnished(vec3 color, vec2 mm, float strength, vec3 foil) {
    float varnish = texture(uMap, vUv).g;
    // Any room also has some light from above.
    float facing = dot(varnishLean(), towardsLamp(mm) + vec2(-0.15, -0.35));
    float near = lamp(mm, vec2(0.0), 0.50);
    color *= 1.0 - 0.20 * varnish - 0.30 * max(-facing, 0.0) * (0.4 + 0.6 * near);
    vec3 shine = strength * (vec3(0.10 * varnish * lamp(mm, vec2(0.0), 0.22) + 0.30 * max(facing, 0.0) * (0.25 + 0.75 * near))
                             + foil * (0.35 * varnish + 0.9 * max(facing, 0.0)));
    return color + shine * (1.0 - color);
}

// Notes in clear ink, which are nearly gone except under the lamp.
vec3 invisibleInk(vec3 color, vec2 mm) {
    float ink = texture(uMap, vUv).g;
    float show = 0.05 + 0.95 * smoothstep(0.15, 0.75, lamp(mm, vec2(0.0), 0.22));
    vec3 shine = 0.45 + 0.50 * rainbow(dot(inLight(mm), vec2(0.007, 0.012)) + dot(tilt, vec2(0.9, -0.8)));
    return mix(color, color * tinted(shine), min(0.80 * (1.0 + uStrength) * ink * show, 1.0));
}

// How far a place in mm is outside the card, negative inside. The corners have a radius of 3 mm.
float outsideCard(vec2 mm) {
    vec2 corner = abs(mm - CARD_MM * 0.5) - (CARD_MM * 0.5 - 3.0);
    return length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0) - 3.0;
}

float coverage(float outside) { return 1.0 - smoothstep(-0.12, 0.0, outside); }

// A sticker pulled off from the bottom right corner. It rolls over a cylinder and lies on its face behind it.
struct Peel {
    float beyond;  // mm past the line where the sticker leaves the card
    vec4 back;     // the back of the sticker, with how much of it covers this place
    float shade;   // shadow of the loose part on what is under it
};
const float ROLL = 5.0;

Peel peel(vec2 mm) {
    const vec2 PULL = vec2(0.7828, 0.6223);
    float x = dot(mm, PULL) - mix(dot(CARD_MM, PULL), -ROLL, uPeel);
    float bend = asin(clamp(x / ROLL, 0.0, 1.0));
    // Along the sticker, from where it leaves the card: to the lower half of the roll, and over the top of it.
    float lower = x <= 0.0 ? x : ROLL * bend;
    float upper = x <= 0.0 ? 3.14159 * ROLL - x : ROLL * (3.14159 - bend);
    vUv = (mm + PULL * (lower - x)) / CARD_MM;
    float off = outsideCard(mm + PULL * (upper - x));
    float light = 0.80 + 0.30 * lamp(mm, PULL * 0.5 * sin(bend), 0.35) + 0.16 * sin(bend * 2.0) - 0.42 * pow(sin(bend), 4.0);
    float grain = 0.03 * (noise(mm * 7.0) - 0.5);
    Peel p;
    p.beyond = x - ROLL;
    p.back = vec4(vec3(0.86, 0.86, 0.84) * light + grain, x < ROLL ? coverage(off) : 0.0);
    // Next to the roll, and around the edge of the part that lies on its face.
    float beside = outsideCard(mm + PULL * (1.5708 * ROLL - x));
    p.shade = x < ROLL ? 0.38 * (1.0 - smoothstep(0.0, 7.0, off))
                       : 0.50 * (1.0 - smoothstep(0.0, 9.0, x - ROLL)) * (1.0 - smoothstep(-3.0, 5.0, beside));
    return p;
}

void main() {
    // The same turn as rotated, for a vector whose y points up.
    tilt = -vec2(uTilt.x * uTurn.x + uTilt.y * uTurn.y, uTilt.y * uTurn.x - uTilt.x * uTurn.y) * (1.0 + uSpeed);
    angle = vec2(cos(uAngle), sin(uAngle));
    aim = rotated(uTurn, angle);

    vUv = vPlace;
    Peel sticker;
    if (uPeel > 0.0) sticker = peel(vPlace * CARD_MM);
    vec2 mm = vUv * CARD_MM;
    float alpha = coverage(outsideCard(mm));

    vec3 color = texture(uCard, vUv).rgb;
    if (uFoil != NONE) {
        // Only paint on top of the card and grooves in it have edges that lean and catch the light on one side.
        vec2 slope = 0.45 * rise(BLUE, 1.6);
        bool relief = uFoil == ETCHED || uFoil == OIL_SLICK || uFoil == GILDED || uFoil == RAISED || uFoil == METAL_CARD;
        if (!relief) slope = vec2(0.0);
        // Bumps lean the other way than grooves.
        if (uFoil == GILDED) slope *= -1.6;
        if (uFoil == RAISED) slope *= -1.0;

        vec4 map = texture(uMap, vUv);
        float pattern = uFoil == DRAGONSCALE ? map.g : 0.0;

        vec3 light;
        bool streaked = uFoil == SURGE || uFoil == RIPPLE || uFoil == HALO || uFoil == TEXTURED || uFoil == DOUBLE_RAINBOW;
        vec4 streaks = vec4(0.0);
        // What the foil under clear varnish throws back.
        vec3 under = vec3(0.0);
        switch (uFoil) {
            case SURGE:
            case RIPPLE:
            case HALO:
            case TEXTURED:
            case DOUBLE_RAINBOW:
                streaks = uFoil == SURGE ? surge(mm) : uFoil == RIPPLE ? ripple(mm) : uFoil == HALO ? halo(mm) : uFoil == DOUBLE_RAINBOW ? doubleRainbow(mm) : textured(mm, map.gb * 2.0 - 1.0);
                light = mix(vec3(0.74), 1.45 * streaks.rgb, 0.85 * streaks.a);
                break;
            case GALAXY: light = galaxy(mm, slope); break;
            case ETCHED: light = calm(etched(mm, slope), 0.80, mm); break;
            case SILVER: light = calm(silver(mm, slope), 0.75, mm); break;
            case OIL_SLICK: light = oilSlick(mm, slope); break;
            case STEP_AND_COMPLEAT: light = stepAndCompleat(mm, slope); break;
            case CONFETTI: light = confetti(mm); break;
            case FRACTURE:
                light = fracture(mm);
                // Light and colourful ink hides most of the colour of the shards and evens them out.
                light = mix(light, vec3(0.60 * luma(light) + 0.40), 0.65 * smoothstep(0.08, 0.30, vividness(color)) * smoothstep(0.15, 0.45, luma(color)));
                break;
            case EMBOSSED: light = calm(brokenGlass(mm, slope), 0.45, mm); break;
            case RAINBOW: light = calm(vivid(mm, slope), 0.50, mm); break;
            case MANA:
            case DRAGONSCALE: light = grainySilver(mm, slope); break;
            case SPOTS: light = spots(mm, slope); break;
            case COSMIC:
            case FACET: light = vec3(QUIET); break;
            case SINGULARITY: light = singularity(mm, slope); break;
            case VAULT: light = vault(mm, slope); break;
            default: light = traditional(mm, slope);
        }
        // The streaks are tuned already. The light of oil slick is added to the card, so there 0 is none.
        if (!streaked) {
            float none = uFoil == OIL_SLICK ? 0.0 : QUIET;
            light = max(none + (1.0 + uStrength) * (tinted(light) - none), 0.0);
        }

        // Ink over foil acts as a colour filter, and strong foil colour hides some of the ink's own colour.
        float grey = luma(color);
        float chroma = clamp(vividness(light), 0.0, 1.0);
        vec3 lit = mix(color, vec3(grey), 0.35 * chroma) * light + light * light * 0.02 * map.r;
        // Oil slick cards are nearly black in print, so the foil adds its light instead of tinting ink. The grey drawing is
        // much darker than in the scans.
        if (uFoil == OIL_SLICK) {
            color = mix(vec3(grey), color, smoothstep(0.10, 0.35, vividness(color))) * mix(0.50, 0.92, smoothstep(0.45, 0.70, grey));
            lit = color + 0.95 * light;
        }
        if (uFoil == MANA || uFoil == DRAGONSCALE) {
            vec3 beam = arches(mm, pattern);
            // Raised edges lean, so they catch a beam that passes beside them.
            under = uFoil == MANA ? 1.2 * arches(mm + 3.3 * varnishLean(), 0.0) : 0.6 * beam;
            lit = lit * (1.0 + 0.9 * beam) + 0.85 * beam;
        }
        // What is bright enough to show over dark ink is added to it.
        if (streaked) lit += (uFoil == SURGE || uFoil == DOUBLE_RAINBOW ? 0.42 : uFoil == TEXTURED ? mix(0.18, 0.42, grey) : uFoil == HALO ? mix(0.80, 0.40, grey) : mix(1.20, 0.45, grey)) * streaks.a * streaks.rgb;
        if (uFoil == EMBOSSED) {
            under = 0.35 * max(light - QUIET, 0.0);
            // The large logo reflects by itself, also where the print under it is dark.
            lit = mix(lit, 0.62 * lit + 0.42 * light * light, map.g * (1.0 - 0.55 * smoothstep(0.55, 0.85, grey)));
        }
        if (uFoil == FRACTURE) lit += 0.30 * max(light - 1.0, 0.0);
        if (uFoil == GALAXY) lit += 0.26 * max(light - 1.15, 0.0);
        if (uFoil == CONFETTI) lit += 0.30 * max(light - QUIET, 0.0) + 0.05 * light;
        // The vortex shows its own colours over the blue and violet ink, but not over the black.
        if (uFoil == SINGULARITY) lit += 0.34 * smoothstep(0.06, 0.34, grey) * max(light - 0.35, 0.0);
        if (uFoil == COSMIC) lit = cosmic(color, mm, slope);
        lit = clipped(lit);
        // A foil card's white is a silvery grey next to paper.
        vec3 matte = color * mix(0.96, 0.82, grey);
        // On cosmic foil the whole picture is foil, dark places too.
        float foil = uFoil == COSMIC ? max(map.r, smoothstep(10.0, 13.0, mm.y) * (1.0 - smoothstep(71.0, 72.5, mm.y))) : map.r;
        vec3 result = mix(matte, lit, foil);
        // The security stamp stays a hologram.
        if (uFoil == FACET) result = mix(facet(color, mm, map.r), result, 1.0 - smoothstep(0.92, 1.0, length((mm - vec2(31.5, 81.7)) / vec2(3.4, 1.9))));

        // With the room light down, everything but the glowing ink goes dark.
        if (uFoil == NEON_INK) result = mix(matte, result, uLight) * mix(0.05, 1.0, uLight);

        // On the other foils green holds something else than metallic ink.
        bool inked = uFoil == METALLIC_INK || uFoil == GILDED || uFoil == NEON_INK || uFoil == RAISED || uFoil == METALLIC_LINES || uFoil == GOLD;
        if (map.g > 0.0 && inked) {
            vec3 special;
            if (uFoil == NEON_INK) {
                special = color * 1.15 + 0.05;
            } else {
                // Gilding is flat or dark in the scans, so its colour comes from here.
                vec3 ink = uFoil == GILDED ? vec3(0.88, 0.70, 0.34) : color;
                // Past full brightness, metallic ink flashes white instead of keeping its colour.
                float m = max(0.60 + (1.0 + uStrength) * (metallicInk(mm, slope) - 0.60), 0.0);
                // Edges facing up are a little lighter wherever the lamp is.
                if (uFoil == GILDED) m = 0.22 + 0.85 * m - 1.3 * dot(turned(slope), vec2(0.45, 0.85));
                if (uFoil == GOLD) m = 0.80 * m + 0.20 + 0.75 * glitter(mm) * (0.25 + lamp(mm, vec2(0.0), 0.5));
                // Thin lines flash in a warmer tone, or their dark colours would turn pale.
                special = ink * m + max(m - 1.0, 0.0) * (uFoil == METALLIC_LINES || uFoil == GOLD ? vec3(0.42, 0.33, 0.16) : vec3(0.55));
            }
            special = clipped(special);
            result = mix(result, special, map.g);
        }
        if (uFoil == DAZZLE) {
            vec3 dot = dots(mm);
            result = color * (0.80 + 0.10 * lamp(mm, vec2(0.0), 0.4)) * (1.0 + 0.45 * dot) + 0.34 * dot * (1.0 - color);
        }
        if (uFoil == METAL_CARD) result = metalCard(grey, mm, slope);
        color = result;
        // The gloss of raised black ink.
        if (uFoil == OIL_SLICK) color += (1.0 - map.r) * 0.05 * lamp(mm, slope * 2.5, 0.22);
        color += 0.035 * lamp(mm, vec2(0.0), 0.3) * (1.0 - color) * map.r;
        if (uFoil == STEP_AND_COMPLEAT) color += (uMarks ? phyrexianMarks(mm) : printedMarks(mm)) * (1.0 - color);
        if (uFoil == SINGULARITY) color += wetBlack(mm, grey) * (1.0 - color);
        if (uFoil == MANA || uFoil == DRAGONSCALE) color = varnished(color, mm, 1.0, under);
        if (uFoil == EMBOSSED) color = varnished(color, mm, 2.0, under);
        if (uFoil == AMPERSAND) color = mix(color, varnished(color, mm, 2.2, vec3(0.0)), 0.6);
        if (uFoil == INVISIBLE_INK) color = invisibleInk(color, mm);
    }
    fragColor = vec4(color * alpha, alpha);
    if (uPeel > 0.0) {
        // What still sticks, or the shadow on the card under it.
        float stuck = coverage(sticker.beyond);
        float roll = clamp(sticker.beyond / ROLL + 1.0, 0.0, 1.0);
        vec4 face = vec4(fragColor.rgb * (1.0 - sticker.shade) * (1.0 - 0.5 * roll), fragColor.a);
        vec4 shadow = vec4(vec3(0.0), sticker.shade * coverage(outsideCard(vPlace * CARD_MM)));
        vec4 low = mix(shadow, face, stuck * alpha);
        vec4 back = vec4(sticker.back.rgb * sticker.back.a, sticker.back.a);
        // At the end the loose sticker disappears.
        fragColor = (back + low * (1.0 - back.a)) * (1.0 - smoothstep(0.80, 1.0, uPeel));
    }
}
