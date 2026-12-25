import Image from 'next/image';
import Link from 'next/link';
import {
  constructMetadata,
  generateBlogPostSchema,
  generateFAQSchema,
  generateTechnicalArticleSchema,
} from '@/lib/seo';
import { AdPlaceholder } from '@/components/ads/AdPlaceholder';

const SLUG = 'kuttam-pokuna-3d-blender-remotion-rtx-3050';
const CANONICAL_URL = `https://www.techvantage.blog/blog/${SLUG}/`;
const HERO_IMAGE = `/blog/${SLUG}/hero.webp`;

export const metadata = constructMetadata({
  path: `/blog/${SLUG}/`,
  title: 'Building a 3D Kuttam Pokuna Documentary on an RTX 3050',
  description:
    "How I recreated Sri Lanka's 1,400-year-old Kuttam Pokuna in 100% code-driven 3D using Blender 5.3 Cycles OptiX, Python, and Remotion on a 6GB RTX 3050.",
  image: HERO_IMAGE,
});

export default function KuttamPokuna3DCaseStudyPage() {
  const faqs = [
    {
      question: 'Can an NVIDIA RTX 3050 (6GB VRAM) realistically handle Blender Cycles OptiX animation?',
      answer:
        'Yes, provided you manage VRAM intentionally. By enabling Persistent Data, instancing repeated vegetation and lantern meshes, clamping Ambient Occlusion samples to 4, and capping light bounces at 4 with OpenImageDenoise (RGB + Albedo + Normal passes), my RTX 3050 averaged 5 to 6 seconds per 720x1280 path-traced frame—completing 19 animated clips (~740 frames) in 78.57 minutes locally.',
    },
    {
      question: 'Why build Blender scenes with Python (bpy) instead of modeling everything manually?',
      answer:
        'Procedural Python scripts make architectural dimensions exact and repeatable. Instead of hand-placing hundreds of dressed granite ashlar blocks and 19 cinema cameras, modular bpy scripts let me iterate on real Kuttam Pokuna measurements (91 ft vs 132 ft), tweak lighting globally, and keep three separate .blend worlds clean inside a 6GB VRAM ceiling.',
    },
    {
      question: 'What changed with physical sky lighting in Blender 5.3.1?',
      answer:
        'Blender 5.3 replaced the older Nishita sky model with MULTIPLE_SCATTERING using aerosol density controls. Pairing sun elevation at 9 degrees with a low sky strength of 0.22 and AgX High Contrast color management prevented washed-out highlights and produced crisp golden-hour shadows across the granite terraces.',
    },
    {
      question: 'Why convert ProRes 4444 alpha overlays to VP9 WebM for Remotion?',
      answer:
        'A 12-bit ProRes 4444 alpha lower-third weighed 104 MB and slowed frame decoding during React compositing. Transcoding it via FFmpeg to VP9 WebM with the yuva420p pixel format shrank the file to 2.5 MB while preserving clean transparency for Remotion OffthreadVideo rendering.',
    },
    {
      question: 'How did the real 6th-century Kuttam Pokuna keep water clean without pumps or chlorine?',
      answer:
        'Built under King Aggabodhi I at Anuradhapura’s Abhayagiri monastic complex, Kuttam Pokuna used buried terracotta intake conduits leading into a three-stage underground filtration vault: a silt-settling sump, a layered stone-gravel-sand percolation bed, and a clear basin feeding a carved granite Makara spout, while sub-floor stone drains recycled outflow directly into nearby paddy fields.',
    },
  ];

  const blogPostSchema = generateBlogPostSchema({
    title: "Building a Photorealistic 3D Documentary of Sri Lanka's Kuttam Pokuna on an RTX 3050",
    description:
      "Inside the local 6GB GPU pipeline—Blender 5.3.1 Cycles OptiX, Python bpy world builders, Poly Haven CC0 assets, Earshot Foley, and Remotion 4—used to recreate 6th-century Anuradhapura hydraulic engineering.",
    date: '2026-12-25',
    url: CANONICAL_URL,
    image: HERO_IMAGE,
    author: 'Bihan Madhusankha',
  });

  const techArticleSchema = generateTechnicalArticleSchema({
    title: 'Code-Driven 3D Documentary Pipeline: Blender 5.3 Cycles OptiX, Python & Remotion on RTX 3050',
    description:
      'Production workflow, 6GB VRAM optimizations, lookdev fixes, FFmpeg alpha encoding, and Remotion compositing benchmarks from creating Hela Urumaya Episode 07.',
    date: '2026-12-25',
    url: CANONICAL_URL,
    image: HERO_IMAGE,
    author: 'Bihan Madhusankha',
    proficiencyLevel: 'Intermediate',
    dependencies: [
      'Blender 5.3.1 (Cycles OptiX)',
      'Python 3 (bpy + bmesh)',
      'Remotion 4 + React 19 + TypeScript',
      'FFmpeg',
      'NVIDIA GeForce RTX 3050 (6GB VRAM)',
    ],
  });

  const faqSchema = generateFAQSchema(faqs);

  const stackRows = [
    {
      stage: 'Path-Traced Renderer',
      tool: 'Blender 5.3.1 (Cycles OptiX)',
      role: 'Raytraced granite reflections, refractive water (IOR 1.333), OpenImageDenoise RGB_ALBEDO_NORMAL, AgX High Contrast',
    },
    {
      stage: 'Procedural 3D Code',
      tool: 'Python (bpy + bmesh)',
      role: 'Built 3 modular .blend worlds and 19 tracked cinema cameras programmatically',
    },
    {
      stage: 'Photoscanned Assets',
      tool: 'Poly Haven (CC0)',
      role: 'Tropical foliage (fern_02, anthurium, calathea), brass Diya lanterns, boulders, and 2K displaced PBR granite/brick/soil maps',
    },
    {
      stage: 'Compositing & HUDs',
      tool: 'Remotion 4 + React 19 + TS',
      role: 'Edge-to-edge 19-shot timeline, frosted-glass dimension HUDs, animated leader pins, curtain wipes, auto-lifting captions',
    },
    {
      stage: 'Narration & Sync',
      tool: 'ElevenLabs + FFmpeg silencedetect',
      role: 'Documentary voiceover locked to ±33ms pause edges across 41 timed caption cues',
    },
    {
      stage: 'Procedural Foley SFX',
      tool: 'Earshot (Local CLI)',
      role: 'Water streams, Makara splash hits, dry-stone block locks, pump motor hums, and transition whooshes',
    },
    {
      stage: 'Encoding & Alpha Video',
      tool: 'FFmpeg 9.1',
      role: '30fps H.264 clip pipeline + 104 MB ProRes 4444 alpha overlay compressed to 2.5 MB transparent VP9 WebM (yuva420p)',
    },
  ];

  const lookdevFixes = [
    {
      title: 'Fixing Bent, Dome-Like Water Reflections',
      symptom: 'Mirror reflections on the pond surface warped like a curved fishbowl lens.',
      fix: 'Blender’s smooth shading interpolated vertex normals across low-poly rectangular water planes. Switching every water mesh to flat shading (use_smooth = False) and driving micro-ripples strictly through animated procedural Wave + Noise bump nodes instantly restored razor-sharp reflections of the granite staircases and oil lamps.',
    },
    {
      title: 'Calibrating Blender 5.3.1 Physical Sky (No More Nishita)',
      symptom: 'Legacy Nishita sky scripts failed or blew out sunlit granite highlights.',
      fix: 'Blender 5.3 replaced NISHITA with MULTIPLE_SCATTERING using aerosol density parameters. Setting sun_elevation to 9° with a restrained sky strength of 0.22 under AgX - High Contrast delivered warm, golden-hour Anuradhapura light without clipping bright stonework.',
    },
    {
      title: 'Eliminating Pitch-Black Coplanar Z-Fighting in Cycles',
      symptom: 'Dark, jagged artifacts appeared randomly across stone courtyard floors.',
      fix: 'Adjacent ground plazas and terrace slabs shared an identical Z = -0.15m plane, confusing ray-surface intersections in Cycles. Offsetting intersecting architectural slabs by 2–4 cm eliminated 100% of black Z-fighting patches.',
    },
    {
      title: 'Replacing Flat Procedural Cutaway Solids with Displaced 2K PBR',
      symptom: 'Early underground filtration prototypes looked like flat CAD diagrams rather than cinema.',
      fix: 'Swapping solid color shaders for 2K Poly Haven CC0 displaced textures (aerial_grass_rock, brick_moss_001, granite_tile) and scattering photoscanned tropical ferns along cutaway edges turned the engineering cross-sections into tactile, believable rock strata.',
    },
    {
      title: 'Fitting Full Path Tracing Into 6GB VRAM at 5–6 Seconds/Frame',
      symptom: 'Complex vegetation + volumetric bounce lighting threatened CUDA/OptiX out-of-memory crashes on an RTX 3050.',
      fix: 'Clamping ShaderNodeAmbientOcclusion.samples = 4, capping max_bounces = 4, instancing shared Poly Haven mesh datablocks across 16 lanterns and foliage clusters, and enabling scene.render.use_persistent_data = True kept VRAM comfortably under 6GB while holding 720×1280 denoised frames to 5–6 seconds each.',
    },
  ];

  return (
    <article className="container mx-auto px-4 py-12 md:px-6 lg:px-8 max-w-4xl">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techArticleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Editorial Masthead */}
      <header className="mb-10 space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
          <Link href="/category/tutorials" className="hover:underline">
            Tutorials &amp; Case Studies
          </Link>
          <span aria-hidden="true">•</span>
          <span>3D Engineering &amp; Automation</span>
          <span aria-hidden="true">•</span>
          <time dateTime="2026-12-25">December 25, 2026</time>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] text-neutral-950 dark:text-white">
          How I Built a Photorealistic 3D Documentary of Sri Lanka’s 1,400-Year-Old Kuttam Pokuna on a 6GB RTX 3050
        </h1>

        <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed">
          No cloud render farms. No Ken Burns photo slideshows. I used Python scripts driving{' '}
          <strong className="text-neutral-900 dark:text-white">Blender 5.3.1 Cycles OptiX</strong>,{' '}
          <strong className="text-neutral-900 dark:text-white">Poly Haven CC0 scans</strong>, and a{' '}
          <strong className="text-neutral-900 dark:text-white">React + Remotion</strong> compositor to turn 6th-century
          Anuradhapura hydraulic engineering into 97.5 seconds of path-traced 3D cinema on a single local laptop GPU.
        </p>

        {/* Author + Production Telemetry Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 font-bold flex items-center justify-center text-sm border border-amber-200 dark:border-amber-800/60">
              BM
            </div>
            <div>
              <div className="text-sm font-bold text-neutral-900 dark:text-white">Bihan Madhusankha</div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                Creator &amp; Pipeline Developer · Hela Urumaya Ep. 07
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <span className="px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300">
              RTX 3050 (6GB)
            </span>
            <span className="px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300">
              78.57m Cycles
            </span>
            <span className="px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300">
              4m 18s Remotion
            </span>
          </div>
        </div>
      </header>

      {/* Widescreen 16:9 Triptych Hero */}
      <figure className="mb-12">
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-2xl ring-1 ring-neutral-200 dark:ring-neutral-800">
          <Image
            src={HERO_IMAGE}
            alt="Three-panel Blender Cycles OptiX render of Kuttam Pokuna: aerial view of the Twin Ponds and Abhayagiri Stupa, 3-stage underground silt trap cutaway, and carved granite Makara water spout"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 900px"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-3 text-sm text-neutral-500 dark:text-neutral-400 text-center">
          Three frames from the final Blender 5.3 Cycles OptiX render: golden-hour aerial overview, 3-stage underground
          filtration cutaway, and the carved granite Makara spout.
        </figcaption>
      </figure>

      {/* Production Metrics Strip */}
      <section
        aria-label="Key production benchmarks"
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
      >
        <div className="p-5 rounded-2xl bg-stone-50 dark:bg-neutral-900 border border-stone-200 dark:border-neutral-800">
          <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Cycles OptiX Clips</div>
          <div className="text-2xl md:text-3xl font-black text-neutral-900 dark:text-white mt-1">19</div>
          <div className="text-xs text-neutral-500 mt-1">~740 denoised frames</div>
        </div>
        <div className="p-5 rounded-2xl bg-stone-50 dark:bg-neutral-900 border border-stone-200 dark:border-neutral-800">
          <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Render Speed</div>
          <div className="text-2xl md:text-3xl font-black text-amber-700 dark:text-amber-400 mt-1">5–6s</div>
          <div className="text-xs text-neutral-500 mt-1">per frame on 6GB VRAM</div>
        </div>
        <div className="p-5 rounded-2xl bg-stone-50 dark:bg-neutral-900 border border-stone-200 dark:border-neutral-800">
          <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Final Duration</div>
          <div className="text-2xl md:text-3xl font-black text-neutral-900 dark:text-white mt-1">97.5s</div>
          <div className="text-xs text-neutral-500 mt-1">2,925 frames @ 30fps</div>
        </div>
        <div className="p-5 rounded-2xl bg-stone-50 dark:bg-neutral-900 border border-stone-200 dark:border-neutral-800">
          <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Final Output</div>
          <div className="text-2xl md:text-3xl font-black text-neutral-900 dark:text-white mt-1">153 MB</div>
          <div className="text-xs text-neutral-500 mt-1">1080×1920 H.264 CRF 17</div>
        </div>
      </section>

      <AdPlaceholder type="header" />

      {/* Main Editorial Body */}
      <div className="space-y-12 text-neutral-700 dark:text-neutral-300 leading-relaxed text-base md:text-lg">
        {/* Section 1 */}
        <section className="space-y-5">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            Why Code a 6th-Century Hydraulic System in 3D?
          </h2>
          <p>
            Whenever you step beside a modern swimming pool, clean water feels effortless—until you walk behind the wall
            into the pump room. Keeping modern water clear takes electric circulation motors, high-pressure fiberglass
            sand tanks, pressure gauges, and steady doses of chlorine.
          </p>
          <p>
            More than <strong>1,400 years ago</strong>, during the reign of <strong>King Aggabodhi I (575–608 CE)</strong>,
            engineers at Sri Lanka’s <strong>Abhayagiri Monastic Complex</strong> in Anuradhapura solved the same problem
            without electricity, chemical dosing, or even cement mortar. Their creation—<strong>Kuttam Pokuna</strong>{' '}
            (the Twin Ponds)—is one of the finest surviving examples of ancient hydrological engineering in South Asia.
          </p>
          <p>
            For <em>Hela Urumaya — Episode 07</em>, I wanted viewers to actually step <em>beneath</em> the stone floor
            and watch water move through buried terracotta pipes, gravel beds, and granite locks. Static photos cannot
            show underground fluid dynamics—so I built a fully code-driven 3D documentary pipeline that runs end-to-end
            on my local <strong>NVIDIA GeForce RTX 3050 (6GB VRAM)</strong>.
          </p>

          {/* 2-Up Modern Contrast Renders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto pt-4">
            <figure className="space-y-2">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-lg border border-neutral-200 dark:border-neutral-800">
                <Image
                  src={`/blog/${SLUG}/modern-pool.webp`}
                  alt="3D Cycles render of a modern tiled swimming pool and three blue exterior sand filter tanks"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 320px"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-xs text-neutral-500 dark:text-neutral-400">
                <strong>World 1 (0:02):</strong> Opening contrast shot—modern tiled pool backed by fiberglass filter
                tanks built in <code>world1_modern_pool.blend</code>.
              </figcaption>
            </figure>
            <figure className="space-y-2">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-lg border border-neutral-200 dark:border-neutral-800">
                <Image
                  src={`/blog/${SLUG}/industrial-pump-room.webp`}
                  alt="3D render of an industrial pool pump room with electric motor fins, pressure gauge, and cobalt filtration tank"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 320px"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-xs text-neutral-500 dark:text-neutral-400">
                <strong>World 1 (0:06):</strong> Industrial pump motor fins, vibrating pressure gauge, and chlorine feed
                lines—setting up the zero-electricity ancient reveal.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Section 2: Engineering of Kuttam Pokuna */}
        <section className="space-y-5">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            What the 3D Reconstruction Had to Get Historically Accurate
          </h2>
          <p>
            Before writing a single line of Blender Python, I mapped out four architectural realities that separate
            Kuttam Pokuna from an ordinary stone tank:
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
              <h3 className="text-lg font-bold text-neutral-950 dark:text-white">
                1. Asymmetrical “Twin” Proportions
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Despite the name, the ponds are not identical. Both share a <strong>51 ft (15.5m)</strong> width, but the
                Northern Pond measures <strong>91 ft (28m)</strong> long while the Southern Pond extends{' '}
                <strong>132 ft (40m)</strong>, linked across a 9 ft dressed-stone causeway.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
              <h3 className="text-lg font-bold text-neutral-950 dark:text-white">
                2. Zero-Mortar Dry-Stone Interlocking
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Stepped granite ashlar blocks were cut to tight tolerances and interlocked mechanically without cement,
                allowing subtle thermal expansion while staying watertight against surrounding clay and brickwork.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
              <h3 className="text-lg font-bold text-neutral-950 dark:text-white">
                3. Three-Stage Underground Filtration
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Reservoir water entered through buried terracotta pipes, dropped heavy mud in a{' '}
                <strong>silt-settling sump</strong>, filtered through layered river stones, gravel, and golden sand,
                and emerged crystal-clear through a sculpted <strong>Makara</strong> spout beneath a five-hooded{' '}
                <strong>Naga</strong> guardian relief.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
              <h3 className="text-lg font-bold text-neutral-950 dark:text-white">
                4. Closed-Loop Eco Drainage
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Nothing went to waste. Concealed sub-floor stone conduits carried overflow and drained pool water
                outward to nourish terraced paddy fields surrounding the monastery.
              </p>
            </div>
          </div>

          {/* 3-Column Monumental & Architectural Renders */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
            <figure className="space-y-2">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-lg border border-neutral-200 dark:border-neutral-800">
                <Image
                  src={`/blog/${SLUG}/kuttam-pokuna-aerial.webp`}
                  alt="Golden-hour 3D aerial view of Kuttam Pokuna twin granite ponds with the Abhayagiri Stupa in the background"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-xs text-neutral-500 dark:text-neutral-400">
                <strong>World 2 Aerial:</strong> Both terraced granite ponds framed against the Abhayagiri Stupa and
                flickering brass <em>Diya</em> oil lamps.
              </figcaption>
            </figure>
            <figure className="space-y-2">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-lg border border-neutral-200 dark:border-neutral-800">
                <Image
                  src={`/blog/${SLUG}/twin-dimensions-hud.webp`}
                  alt="Frosted-glass Remotion HUD comparing the 91 ft Northern Pond and 132 ft Southern Pond over the 3D staircase"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-xs text-neutral-500 dark:text-neutral-400">
                <strong>Remotion HUD:</strong> Frosted-glass React overlay comparing 91 ft (28m) vs 132 ft (40m) across
                the symmetrical <em>Punkalasa</em>-flanked stairs.
              </figcaption>
            </figure>
            <figure className="space-y-2">
              <div className="relative aspect-[4/5] sm:aspect-[9/16] w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-lg border border-neutral-200 dark:border-neutral-800">
                <Image
                  src={`/blog/${SLUG}/interlocking-granite-cutaway.webp`}
                  alt="3D structural cutaway of zero-mortar interlocking granite ashlar blocks sliding flush against brick backing"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-xs text-neutral-500 dark:text-neutral-400">
                <strong>World 3 Masonry Cutaway:</strong> Animated dry-stone granite blocks locking flush against the
                brick retaining wall with zero cement mortar.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Section 3: Complete Local Tech Stack */}
        <section className="space-y-5">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            The Complete Local GPU Tech Stack
          </h2>
          <p>
            Every frame, sound effect, caption cue, and video encode ran locally on Windows without paying for a single
            minute of cloud GPU rendering. Here is how each tool fit into the automated pipeline:
          </p>

          <div className="overflow-x-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-stone-100 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
                  <th className="py-3.5 px-4 font-bold text-neutral-900 dark:text-white">Stage</th>
                  <th className="py-3.5 px-4 font-bold text-neutral-900 dark:text-white">Technology</th>
                  <th className="py-3.5 px-4 font-bold text-neutral-900 dark:text-white">Role in Pipeline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {stackRows.map((row) => (
                  <tr key={row.stage} className="hover:bg-stone-50/70 dark:hover:bg-neutral-900/50">
                    <td className="py-3.5 px-4 font-semibold text-neutral-900 dark:text-neutral-100 whitespace-nowrap">
                      {row.stage}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-amber-800 dark:text-amber-400">
                      {row.tool}
                    </td>
                    <td className="py-3.5 px-4 text-neutral-600 dark:text-neutral-400">{row.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: Building 3 Modular 3D Worlds in Python */}
        <section className="space-y-5">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            Building Three Photoreal 3D Worlds in Python (Instead of by Hand)
          </h2>
          <p>
            Hand-assembling hundreds of beveled stone courses, 11-step staircases, 16 lanterns, buried terracotta pipes,
            and 19 animated cameras inside Blender’s GUI is slow and fragile. Instead, I split the documentary into a
            shared helper library (<code>ep07_common.py</code>) and three modular Python world builders:
          </p>

          <ul className="space-y-3 pl-5 list-disc marker:text-amber-600">
            <li>
              <strong>
                <code>build_world1_modern_pool.py</code> → <code>world1_modern_pool.blend</code>:
              </strong>{' '}
              Generates the sunlit modern pool deck plus the enclosed industrial filtration room with spinning motor
              fins, cobalt sand tank, glass chlorine canister, and an animated pressure needle.
            </li>
            <li>
              <strong>
                <code>build_world2_kuttam_pokuna.py</code> → <code>world2_kuttam_pokuna.blend</code>:
              </strong>{' '}
              Constructs the entire Twin Ponds complex to scale—stepped interlocking stone courses,{' '}
              <em>Punkalasa</em> pots along the staircases, the carved granite <strong>Makara spout</strong> pouring a
              refractive water arc with animated splash droplets, 16 flickering Poly Haven brass <em>Diya</em> lamps, and
              the brick <strong>Abhayagiri Stupa</strong> rising behind Anuradhapura hills.
            </li>
            <li>
              <strong>
                <code>build_world3_cutaway.py</code> → <code>world3_cutaway.blend</code>:
              </strong>{' '}
              Spaced five standalone engineering cutaway stages along the X-axis—animated mortarless blocks, terracotta
              intake conduits, the 3-chamber silt-trap and sand/gravel vault with moving flow tracers, sub-floor
              granite drains, and flooded terraced paddy fields. Separating zones along the X-axis kept every shot
              visually isolated and prevented unused geometry from crowding 6GB of VRAM.
            </li>
          </ul>

          {/* 3-Column Cutaway & Macro Triptych */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
            <figure className="space-y-2">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-lg border border-neutral-200 dark:border-neutral-800">
                <Image
                  src={`/blog/${SLUG}/filtration-vault-cutaway.webp`}
                  alt="3-stage underground silt trap, gravel and sand filter bed, and crystal basin cutaway render with leader callouts"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-xs text-neutral-500 dark:text-neutral-400">
                <strong>3-Stage Filtration Cutaway:</strong> Silt settling sump (1), river gravel &amp; sand bed (2),
                and crystal basin (3) annotated with Remotion leader pins.
              </figcaption>
            </figure>
            <figure className="space-y-2">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-lg border border-neutral-200 dark:border-neutral-800">
                <Image
                  src={`/blog/${SLUG}/makara-water-spout.webp`}
                  alt="Macro Cycles OptiX render of the carved granite Makara water spout pouring a refractive stream into Kuttam Pokuna"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-xs text-neutral-500 dark:text-neutral-400">
                <strong>Makara Water Spout Macro:</strong> Refractive water stream (<code>IOR 1.333</code>) with
                animated impact droplets pouring into the stone basin.
              </figcaption>
            </figure>
            <figure className="space-y-2">
              <div className="relative aspect-[4/5] sm:aspect-[9/16] w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-lg border border-neutral-200 dark:border-neutral-800">
                <Image
                  src={`/blog/${SLUG}/paddy-outflow-eco-cycle.webp`}
                  alt="3D render of Kuttam Pokuna stone drainage channel directing used pond water into surrounding paddy fields"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-xs text-neutral-500 dark:text-neutral-400">
                <strong>Zero-Waste Eco Outflow:</strong> Sub-floor granite archway channeling discharged water straight
                into sunlit irrigation fields.
              </figcaption>
            </figure>
          </div>
        </section>

        <AdPlaceholder type="content" description="Mid-Article Advertisement" />

        {/* Section 5: 5 Real Lookdev & 6GB VRAM Fixes */}
        <section className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            5 Real CGI Pitfalls I Caught Before the 78-Minute Batch Render
          </h2>
          <p>
            Rendering fast low-sample lookdev thumbnails before launching an overnight GPU batch saved hours of wasted
            compute. Here are the five real bugs that broke early frames—and the exact fixes that solved them:
          </p>

          <div className="space-y-4">
            {lookdevFixes.map((item, idx) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-stone-50 dark:bg-neutral-900/70 border border-stone-200 dark:border-neutral-800 space-y-2"
              >
                <h3 className="text-lg font-bold text-neutral-950 dark:text-white">
                  {idx + 1}. {item.title}
                </h3>
                <p className="text-sm text-red-700 dark:text-red-400 font-medium">
                  Problem: {item.symptom}
                </p>
                <p className="text-sm md:text-base text-neutral-700 dark:text-neutral-300">
                  <strong className="text-neutral-900 dark:text-white">Fix:</strong> {item.fix}
                </p>
              </div>
            ))}
          </div>

          {/* Authentic bpy Snippet */}
          <div className="rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950 text-neutral-100 shadow-lg">
            <div className="px-4 py-2.5 bg-neutral-900 border-b border-neutral-800 text-xs font-mono text-neutral-400 flex items-center justify-between">
              <span>ep07_common.py — Blender 5.3 Cycles OptiX (6GB VRAM Profile)</span>
              <span className="text-amber-400">Python / bpy</span>
            </div>
            <pre className="p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed text-neutral-200">
              <code>{`import math, bpy

scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.device = 'GPU'
scene.cycles.samples = 20
scene.cycles.max_bounces = 4
scene.cycles.use_denoising = True
scene.cycles.denoiser = 'OPENIMAGEDENOISE'
scene.cycles.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
scene.render.use_persistent_data = True  # Keeps BVH & textures resident in 6GB VRAM

# Blender 5.3 Physical Sky (MULTIPLE_SCATTERING replaces legacy NISHITA)
sky = scene.world.node_tree.nodes.new('ShaderNodeTexSky')
sky.sky_type = 'MULTIPLE_SCATTERING'
sky.sun_elevation = math.radians(9.0)
bg = scene.world.node_tree.nodes['Background']
bg.inputs['Strength'].default_value = 0.22

# Color management for warm golden-hour granite contrast
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - High Contrast'`}</code>
            </pre>
          </div>
        </section>

        {/* Section 6: Remotion 4 Compositing + Alpha Video */}
        <section className="space-y-5">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            Compositing in Remotion 4: Precision Captions &amp; Lightweight Alpha Overlays
          </h2>
          <p>
            Once all 19 OptiX clips finished rendering, I assembled the final vertical 1080×1920 cut in{' '}
            <strong>Remotion 4 (React 19 + TypeScript + Tailwind CSS v4)</strong> inside{' '}
            <code>Episode07KuttamPokuna.tsx</code>. Treating the edit timeline as React code unlocked three major
            advantages over a manual NLE edit:
          </p>

          <ul className="space-y-3 pl-5 list-disc marker:text-amber-600">
            <li>
              <strong>Zero-Ghosting Scene Cuts:</strong> All 19 renders sit edge-to-edge with opaque whip-curtain
              wipes synchronized to local <strong>Earshot</strong> transition whooshes—avoiding muddy alpha crossfades
              between mismatched lighting angles.
            </li>
            <li>
              <strong>±33ms Voiceover Caption Alignment:</strong> Running FFmpeg’s <code>silencedetect</code> over the
              ElevenLabs narration produced exact pause timestamps, locking all 41 animated captions and frosted-glass
              engineering HUDs cleanly to natural speech breaths.
            </li>
            <li>
              <strong>97.6% Smaller Transparent Lower-Third Video:</strong> A 12-bit ProRes 4444 lower-third motion
              graphic weighed <strong>104 MB</strong> and choked frame decoding. Converting it via FFmpeg into
              transparent VP9 WebM (<code>yuva420p</code>) dropped it to <strong>2.5 MB</strong> while preserving clean
              alpha edges inside Remotion’s <code>&lt;OffthreadVideo transparent /&gt;</code>. Whenever a lower-third
              overlay entered frame, a reactive offset smoothly lifted the captions from <code>bottom: 112px</code> to{' '}
              <code>bottom: 295px</code> so text never collided with the graphic.
            </li>
          </ul>

          {/* FFmpeg Alpha Transcode Snippet */}
          <div className="rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950 text-neutral-100 shadow-lg">
            <div className="px-4 py-2.5 bg-neutral-900 border-b border-neutral-800 text-xs font-mono text-neutral-400 flex items-center justify-between">
              <span>FFmpeg — ProRes 4444 Alpha (104 MB) → Transparent VP9 WebM (2.5 MB)</span>
              <span className="text-emerald-400">Shell</span>
            </div>
            <pre className="p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed text-neutral-200">
              <code>{`ffmpeg -i lower_third_prores4444.mov \\
  -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 2M -auto-alt-ref 0 \\
  -an lower_third_alpha.webm`}</code>
            </pre>
          </div>
        </section>

        {/* Section 7: Final Production Benchmarks & Lessons */}
        <section className="space-y-5">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            Final Benchmarks &amp; Takeaways for Indie Creators
          </h2>
          <p>
            You do not need an RTX 4090 cluster or expensive cloud render credits to ship cinema-grade historical 3D
            documentaries. Splitting worlds modularly in Python, catching reflection and Z-fighting bugs with fast
            lookdev passes, and letting React/Remotion handle every HUD, leader pin, and caption layout turned a modest
            6GB RTX 3050 into a predictable, repeatable studio pipeline.
          </p>

          <div className="rounded-2xl bg-stone-50 dark:bg-neutral-900 border border-stone-200 dark:border-neutral-800 p-6 md:p-8">
            <h3 className="text-lg font-bold text-neutral-950 dark:text-white mb-4">
              End-to-End Production Ledger (Episode 07)
            </h3>
            <dl className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="flex justify-between gap-4 py-2 border-b border-neutral-200 dark:border-neutral-800">
                <dt className="text-neutral-500">GPU Hardware</dt>
                <dd className="font-mono font-semibold text-neutral-900 dark:text-white">RTX 3050 (6GB VRAM)</dd>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-neutral-200 dark:border-neutral-800">
                <dt className="text-neutral-500">3D Worlds &amp; Shots</dt>
                <dd className="font-mono font-semibold text-neutral-900 dark:text-white">3 .blend / 19 OptiX clips</dd>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-neutral-200 dark:border-neutral-800">
                <dt className="text-neutral-500">Total Cycles GPU Render</dt>
                <dd className="font-mono font-semibold text-neutral-900 dark:text-white">78.57 minutes (~740 frames)</dd>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-neutral-200 dark:border-neutral-800">
                <dt className="text-neutral-500">Remotion Final Composite</dt>
                <dd className="font-mono font-semibold text-neutral-900 dark:text-white">4m 18s (1080×1920, CRF 17)</dd>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-neutral-200 dark:border-neutral-800">
                <dt className="text-neutral-500">Audio &amp; Foley Layers</dt>
                <dd className="font-mono font-semibold text-neutral-900 dark:text-white">VO + BGM (0.11) + 7 SFX</dd>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-neutral-200 dark:border-neutral-800">
                <dt className="text-neutral-500">Final Delivery File</dt>
                <dd className="font-mono font-semibold text-neutral-900 dark:text-white">153.1 MB · 97.5s · 30fps</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* FAQs */}
        <section className="pt-4">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
              >
                <h3 className="text-base md:text-lg font-bold text-neutral-950 dark:text-white mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <AdPlaceholder type="content" description="Post-Article Advertisement" />

      {/* Related Guides */}
      <footer className="mt-16 pt-10 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="text-2xl font-bold mb-6 text-neutral-950 dark:text-white">
          Continue Reading on TechVantage
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <Link
            href="/blog/setup-run-local-llms-windows-2026-npu-gpu"
            className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:border-blue-600 transition-colors group block"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Tutorials</span>
            <h3 className="text-lg font-bold mt-2 group-hover:text-blue-600 transition-colors">
              How to Setup and Run Local LLMs on Windows with NPU &amp; GPU Optimization
            </h3>
            <p className="text-sm text-neutral-500 mt-2">
              Another local-hardware workflow: running quantized AI models privately without cloud bills.
            </p>
          </Link>
          <Link
            href="/blog/top-ai-coding-tools-2026"
            className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:border-blue-600 transition-colors group block"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Developer Tools</span>
            <h3 className="text-lg font-bold mt-2 group-hover:text-blue-600 transition-colors">
              Top AI Coding Tools for Developers: Verified Rankings &amp; Winning Combos
            </h3>
            <p className="text-sm text-neutral-500 mt-2">
              Compare the code assistants and agent workflows powering modern solo engineering pipelines.
            </p>
          </Link>
        </div>
      </footer>
    </article>
  );
}
