import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {
  Chip,
  Mark,
  Grid,
  NodeCard,
  Port,
  Rain,
  SendButton,
  Shoe,
  Sole,
  Tail,
  Wordmark,
  clampFade,
  ease,
  typed,
} from "./pieces";
import {BLUE, CARD, INK, LILAC, MUTED, PAPER, PLATE, SANS as font, YELLOW} from "./theme";

function Stage({
  scale,
  x = 0,
  y = 0,
  children,
}: {
  scale: number;
  x?: number;
  y?: number;
  children: React.ReactNode;
}) {
  return (
    <AbsoluteFill style={{overflow: "hidden"}}>
      <div
        style={{
          width: 1920,
          height: 1080,
          transform: `translate(${x}px, ${y}px) scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
}

export function OpenScene() {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [10, 36], [0.42, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const letters = clampFade(frame, 18, 34);
  const cardIn = interpolate(frame, [78, 108], [420, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const cardOpacity = clampFade(frame, 76, 90);
  const grid = clampFade(frame, 96, 118);
  const logoOut = interpolate(frame, [100, 124], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toNode = interpolate(frame, [100, 128], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const pan = interpolate(frame, [168, 210], [0, -520], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

  return (
    <AbsoluteFill style={{background: PLATE, overflow: "hidden"}}>
      <div style={{opacity: grid}}>
        <Grid />
      </div>
      <Stage scale={1} x={pan}>
        <AbsoluteFill style={{opacity: logoOut}}>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) scale(${grow})`,
              display: "flex",
              alignItems: "center",
            }}
          >
            <div
              style={{
                background: YELLOW,
                borderRadius: "36px 10px 10px 36px",
                padding: "26px 34px",
                transform: "skewX(-12deg)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div style={{transform: "skewX(12deg)", opacity: letters, marginRight: 8}}>
                <Wordmark color={INK} height={78} />
              </div>
              <div style={{transform: "skewX(12deg)", opacity: 1 - letters}}>
                <Mark size={54} />
              </div>
            </div>
            <div
              style={{
                width: 22,
                alignSelf: "stretch",
                margin: "18px -6px",
                background: PLATE,
                borderRadius: 20,
                opacity: letters,
              }}
            />
            <div
              style={{
                background: YELLOW,
                borderRadius: "10px 28px 28px 10px",
                padding: "28px 26px",
                transform: "skewX(-12deg)",
                opacity: letters,
              }}
            >
              <div
                style={{
                  transform: "skewX(12deg)",
                  fontFamily: font,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  fontSize: 28,
                  color: INK,
                }}
              >
                AGENT
              </div>
            </div>
          </div>
        </AbsoluteFill>

        <div
          style={{
            position: "absolute",
            left: 760 - toNode * 220,
            top: 250 + cardIn * 0.15 - toNode * 40,
            opacity: cardOpacity * (1 - toNode),
            transform: `scale(${1.15 - toNode * 0.25})`,
          }}
        >
          <div
            style={{
              width: 430,
              height: 390,
              borderRadius: 36,
              background: "#E6E6E6",
              display: "grid",
              placeItems: "center",
              boxShadow: "0 24px 50px rgba(0,0,0,0.35)",
            }}
          >
            <Shoe variant="white" width={320} />
          </div>
          <div style={{position: "absolute", left: 70, bottom: -36}}>
            <Tail color={LILAC} rotate={-20} />
          </div>
          <Chip kind="you" style={{position: "absolute", left: 18, bottom: -78}} />
        </div>

        <div style={{opacity: toNode}}>
          <NodeCard title="LOAD IMAGE" x={690} y={250} w={420} h={430}>
            <div style={{display: "flex", justifyContent: "flex-end", gap: 28, padding: "8px 16px 0"}}>
              <Port label="IMAGE" color="#7EB6FF" side="right" />
            </div>
            <div style={{display: "flex", justifyContent: "flex-end", padding: "4px 16px 8px"}}>
              <Port label="MASK" color="#B7B7B7" side="right" />
            </div>
            <div
              style={{
                margin: "0 16px",
                background: "#2A2A2A",
                borderRadius: 8,
                padding: "8px 10px",
                fontSize: 14,
              }}
            >
              hero_shoe.png
            </div>
            <div style={{margin: "10px 16px 0", background: "#EFEFEF", borderRadius: 8, height: 210, display: "grid", placeItems: "center"}}>
              <Shoe variant="white" width={230} />
            </div>
            <div style={{textAlign: "center", color: "#9A9A9A", fontSize: 13, marginTop: 8}}>
              1152 x 928
            </div>
          </NodeCard>
          <Chip kind="you" style={{position: "absolute", left: 430, top: 340}} />
        </div>

        <div
          style={{
            position: "absolute",
            left: 760,
            top: 28,
            display: "flex",
            gap: 12,
            opacity: grid * (1 - toNode * 0.2),
          }}
        >
          {["#D5D5D5", "#8EB4F8", "#CFCFCF", "#F090F8", "#E4E4E4"].map((color) => (
            <div key={color} style={{width: 54, height: 36, borderRadius: 10, background: color}} />
          ))}
        </div>
      </Stage>
    </AbsoluteFill>
  );
}

export function PromptScene({line}: {line: string}) {
  const frame = useCurrentFrame();
  const settle = interpolate(frame, [0, 16], [1.08, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });
  const full =
    line === "build"
      ? "build a workflow for hero product shots"
      : line === "color"
        ? "add some color"
        : "make cinematic shots for a promo video";
  const text =
    line === "build"
      ? typed(full, frame, 6, 1.25)
      : line === "color"
        ? typed(full, frame, 2, 1.4)
        : typed(full, frame, 0, 1.45);
  const you = line === "build" ? clampFade(frame, 4, 12) : 0;

  return (
    <AbsoluteFill style={{background: "#2A2A2A", overflow: "hidden"}}>
      <Stage scale={settle}>
        <div
          style={{
            position: "absolute",
            left: 160,
            top: 180,
            width: 1500,
            height: 640,
            background: CARD,
            borderRadius: 54,
            boxShadow: "0 30px 80px rgba(0,0,0,0.28)",
          }}
        >
          <div
            style={{
              padding: "78px 80px",
              color: "white",
              fontFamily: font,
              fontWeight: 500,
              fontSize: line === "color" ? 72 : 64,
              letterSpacing: "-0.035em",
              lineHeight: 1.12,
              maxWidth: 1180,
            }}
          >
            {line === "cine" ? (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: BLUE,
                  color: "#E7F0FF",
                  borderRadius: 14,
                  padding: "6px 16px",
                  fontSize: 36,
                  marginRight: 18,
                  transform: "translateY(-6px)",
                }}
              >
                <span style={{fontSize: 28}}>⌁</span>
                Load Image
              </span>
            ) : null}
            {text}
            {line === "cine" && text.length < full.length ? (
              <span style={{opacity: 0.28}}>{full.slice(text.length, text.length + 12)}</span>
            ) : null}
          </div>
          <div style={{position: "absolute", left: 48, bottom: 36, color: "#D0D0D0", fontSize: 42}}>+</div>
          <div style={{position: "absolute", right: 40, bottom: 32}}>
            <SendButton />
          </div>
          {you ? (
            <div style={{position: "absolute", right: 150, bottom: -20, opacity: you}}>
              <Chip kind="you" />
              <div style={{position: "absolute", right: 18, top: -16}}>
                <Tail color={LILAC} rotate={40} />
              </div>
            </div>
          ) : null}
        </div>
      </Stage>
    </AbsoluteFill>
  );
}

const referenceCopy =
  "Slow push up to the pair hanging on the wire, rain streaking past, streetlamp flare on the soles.";

export function BuildScene() {
  const frame = useCurrentFrame();
  const pan = interpolate(frame, [40, 110], [0, -640], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const wire = clampFade(frame, 112, 145);
  const preview = clampFade(frame, 130, 155);
  const text = typed(referenceCopy, frame, 6, 1.1);

  return (
    <Grid>
      <Stage scale={1.15} x={pan} y={40}>
        <NodeCard title="REFERENCE TO IMAGE" x={430} y={180} w={760} h={560} border="#8C9A3E">
          <div style={{display: "flex", justifyContent: "space-between", padding: "16px 22px 0"}}>
            <Port label="image" color={YELLOW} />
            <Port label="IMAGE" color={YELLOW} side="right" />
          </div>
          <div
            style={{
              margin: "18px 22px",
              background: "#4A4A4A",
              borderRadius: 16,
              minHeight: 180,
              padding: "22px 24px",
              fontSize: 28,
              lineHeight: 1.25,
              color: "white",
              fontFamily: font,
            }}
          >
            {text}
          </div>
          <div style={{display: "grid", gridTemplateColumns: "180px 1fr", gap: 8, padding: "8px 28px", color: MUTED, fontSize: 20}}>
            <div>model</div>
            <div style={{color: "white"}}>Model A</div>
            <div>resolution</div>
            <div style={{color: "white"}}>1080p</div>
            <div>aspect_ratio</div>
            <div style={{color: "white"}}>5:4</div>
          </div>
        </NodeCard>
        <div style={{position: "absolute", left: 980, top: 470}}>
          <Chip kind="agent" />
          <div style={{position: "absolute", left: -8, top: -20}}>
            <Tail color={YELLOW} rotate={-50} />
          </div>
        </div>
        <NodeCard title="SAVE IMAGE" x={1280} y={150} w={520} h={620}>
          <div style={{position: "absolute", left: -6, top: 70}}>
            <Port label="" color="#E070C0" />
          </div>
          <div
            style={{
              margin: 18,
              height: 500,
              borderRadius: 16,
              background: preview > 0.05 ? "#101820" : "#3A3A3A",
              overflow: "hidden",
              position: "relative",
              opacity: 0.35 + preview * 0.65,
            }}
          >
            <Rain frame={frame} count={18} />
            <div style={{position: "absolute", left: 80, top: 150, transform: "rotate(-8deg)"}}>
              <Shoe variant="white" width={300} />
            </div>
          </div>
        </NodeCard>
        <svg width="1920" height="1080" style={{position: "absolute", inset: 0, pointerEvents: "none"}}>
          <path
            d="M1188 430 C 1280 430, 1280 250, 1288 230"
            stroke="#E070C0"
            strokeWidth="5"
            fill="none"
            strokeDasharray="420"
            strokeDashoffset={420 - wire * 420}
          />
        </svg>
      </Stage>
    </Grid>
  );
}

export function TitleScene({
  first,
  second,
  secondAt,
}: {
  first: string;
  second: string;
  secondAt: number;
}) {
  const frame = useCurrentFrame();
  const a = clampFade(frame, 8, 18);
  const b = clampFade(frame, secondAt, secondAt + 12);
  const rise = interpolate(frame, [secondAt, secondAt + 14], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  return (
    <AbsoluteFill
      style={{
        background: PAPER,
        color: INK,
        fontFamily: font,
        fontWeight: 500,
        fontSize: 64,
        letterSpacing: "0.08em",
        display: "grid",
        placeItems: "center",
      }}
    >
      <div style={{textAlign: "center", lineHeight: 1.25}}>
        <div style={{opacity: a}}>{first}</div>
        <div style={{opacity: b, transform: `translateY(${rise}px)`}}>{second}</div>
      </div>
    </AbsoluteFill>
  );
}

const graphPrompts = [
  "Generate a night splash-up on wet concrete stairs, white technical sneakers mid-stride",
  "Generate hands tying white sneakers on a wet stone stoop at night, rain reflections, soft city bokeh",
  "Generate white sneakers hanging from a rain-soaked wire at night, streetlamp backlight, dripping soles",
  "Generate a subway-platform sprint, white sneakers mid-stride, yellow strip, train headlights",
  "Generate a low-angle manhole splash at night, white sneakers, steam rising, elevated tracks",
  "Generate a bridge-deck sprint at night, white sneakers splashing, city bokeh and light trails",
];

export function GraphScene() {
  const frame = useCurrentFrame();
  const t = frame / 60;
  const agentX = interpolate(t, [0.2, 1.3, 2.4, 3.6], [980, 1240, 860, 1040], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const agentY = interpolate(t, [0.2, 1.3, 2.4, 3.6], [280, 180, 620, 760], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <Grid>
      <Stage scale={0.72} y={-20}>
        <NodeCard title="LOAD IMAGE" x={40} y={340} w={280} h={300}>
          <div style={{margin: "8px 12px", background: "#2A2A2A", borderRadius: 6, fontSize: 12, padding: "6px 8px"}}>
            hero_shoe.png
          </div>
          <div style={{margin: "8px 12px", background: "#EFEFEF", borderRadius: 8, height: 150, display: "grid", placeItems: "center"}}>
            <Shoe variant="white" width={180} />
          </div>
          <div style={{textAlign: "center", color: "#888", fontSize: 12}}>1152 x 928</div>
        </NodeCard>
        {graphPrompts.map((prompt, index) => {
          const col = index % 3;
          const row = Math.floor(index / 3);
          const x = 380 + col * 470;
          const y = 40 + row * 500;
          const show = clampFade(frame, 8 + index * 10, 20 + index * 10);
          const filled = clampFade(frame, 70 + index * 12, 90 + index * 12);
          return (
            <React.Fragment key={prompt}>
              <NodeCard
                title="REFERENCE IMAGE"
                x={x}
                y={y}
                w={300}
                h={230}
                opacity={0.25 + show * 0.75}
                border={show > 0.8 ? "#3A3A3A" : "#8C9A3E"}
                dashed={show < 0.8}
              >
                <div style={{padding: "8px 12px", fontSize: 12, lineHeight: 1.3, color: "#DDD"}}>{prompt}</div>
                <div style={{padding: "0 12px", fontSize: 11, color: "#9A9A9A"}}>Model A, 1080p, 5:4</div>
              </NodeCard>
              <NodeCard
                title="SAVE IMAGE"
                x={x + 40}
                y={y + 250}
                w={250}
                h={180}
                dashed={filled < 0.5}
                border={filled < 0.5 ? "#8C9A3E" : "#3A3A3A"}
                opacity={0.3 + show * 0.7}
              >
                <div style={{margin: 10, height: 120, borderRadius: 10, background: filled > 0.5 ? "#101820" : "#333", overflow: "hidden", display: "grid", placeItems: "center"}}>
                  {filled > 0.5 ? <Shoe variant={index % 2 ? "color" : "white"} width={150} /> : null}
                </div>
              </NodeCard>
            </React.Fragment>
          );
        })}
        <div style={{position: "absolute", left: agentX, top: agentY}}>
          <Chip kind="agent" />
          <div style={{position: "absolute", left: 20, top: -18}}>
            <Tail color={YELLOW} rotate={-10} />
          </div>
        </div>
      </Stage>
    </Grid>
  );
}

export function StripScene() {
  const frame = useCurrentFrame();
  const colorize = clampFade(frame, 28, 55);
  const agent = clampFade(frame, 36, 50);
  const you = clampFade(frame, 78, 96);
  const cards = [-360, -180, 0, 180, 360];
  return (
    <AbsoluteFill style={{background: "#161616"}}>
      <div style={{position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -54%)", display: "flex"}}>
        {cards.map((offset, index) => (
          <div
            key={offset}
            style={{
              width: 280,
              height: 360,
              marginLeft: index === 0 ? 0 : -70,
              borderRadius: 28,
              overflow: "hidden",
              background: "#101820",
              transform: `translateX(${offset * 0.05}px) rotate(${(index - 2) * 2}deg)`,
              boxShadow: "0 16px 30px rgba(0,0,0,0.35)",
              position: "relative",
            }}
          >
            <Rain frame={frame + index * 4} count={10} />
            <div style={{position: "absolute", left: 10, top: 90, opacity: 1 - colorize}}>
              <Shoe variant="white" width={250} />
            </div>
            <div style={{position: "absolute", left: 10, top: 90, opacity: colorize}}>
              <Shoe variant="color" width={250} />
            </div>
          </div>
        ))}
      </div>
      <div style={{position: "absolute", left: 860, top: 760, opacity: agent * (1 - you)}}>
        <Tail color={YELLOW} rotate={10} />
        <Chip kind="agent" />
      </div>
      <div style={{position: "absolute", left: 1040, top: 560, opacity: you}}>
        <Tail color={LILAC} rotate={-30} />
        <Chip kind="you" />
      </div>
    </AbsoluteFill>
  );
}

export function PickedScene() {
  const frame = useCurrentFrame();
  const settle = interpolate(frame, [0, 16], [1.06, 1], {extrapolateRight: "clamp", easing: ease});
  return (
    <Grid>
      <Stage scale={settle}>
        <NodeCard title="LOAD IMAGE" x={620} y={180} w={520} h={640} border="#F2F2F2">
          <div style={{display: "flex", justifyContent: "flex-end", padding: "6px 16px"}}>
            <Port label="IMAGE" color="#7EB6FF" side="right" />
          </div>
          <div style={{display: "flex", justifyContent: "flex-end", padding: "0 16px 8px"}}>
            <Port label="MASK" color="#B7B7B7" side="right" />
          </div>
          <div style={{margin: "0 16px", background: "#2A2A2A", borderRadius: 8, padding: "8px 10px", fontSize: 16}}>
            street_v4.png
          </div>
          <div style={{margin: "12px 16px 0", height: 360, borderRadius: 8, background: "#101820", overflow: "hidden", position: "relative"}}>
            <Rain frame={frame} count={16} />
            <div style={{position: "absolute", left: 40, bottom: 30}}>
              <Shoe variant="color" width={400} />
            </div>
          </div>
          <div style={{textAlign: "center", color: "#9A9A9A", marginTop: 10, fontSize: 16}}>1152 x 928</div>
        </NodeCard>
        <div style={{position: "absolute", left: 1160, top: 300}}>
          <Tail color={LILAC} rotate={70} />
          <Chip kind="you" />
        </div>
      </Stage>
    </Grid>
  );
}

export function ChainScene() {
  const frame = useCurrentFrame();
  const t = frame / 60;
  const focus = interpolate(t, [0, 0.8, 1.5], [0, 1, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const x = interpolate(focus, [0, 1, 2], [80, -180, -460]);
  const prompt = typed(
    "Dutch-angle climb up the wet concrete stairs, lugs grip the edge as splash kicks hard, trailing leg drives past in the rain.",
    frame,
    4,
    1.3,
  );
  return (
    <Grid>
      <Stage scale={1.12} x={x}>
        <NodeCard title="PROMPT" x={520} y={300} w={640} h={420} border="#8C9A3E" dashed={focus < 0.4}>
          <div style={{display: "flex", justifyContent: "space-between", padding: "12px 16px"}}>
            <div>
              <Port label="clip" color="#7DCE6A" />
              <div style={{height: 8}} />
              <Port label="prompt" color="#7DCE6A" />
            </div>
            <Port label="CONDITIONING" color="#E0A050" side="right" />
          </div>
          <div style={{margin: "8px 16px", background: "#4A4A4A", borderRadius: 12, padding: 16, fontSize: 22, lineHeight: 1.3, fontFamily: font}}>
            {prompt}
          </div>
        </NodeCard>
        <NodeCard title="SAMPLER" x={1240} y={280} w={460} h={460}>
          <div style={{display: "flex", justifyContent: "space-between", padding: "8px 16px"}}>
            <div style={{display: "grid", gap: 8}}>
              <Port label="model" color="#C9A6E8" />
              <Port label="positive" color="#E0A050" />
              <Port label="negative" color="#E0A050" />
              <Port label="latent_image" color="#E070C0" />
            </div>
            <Port label="LATENT" color="#E070C0" side="right" />
          </div>
          <div style={{padding: "18px 20px", color: "#C8C8C8", fontSize: 18, display: "grid", gap: 8}}>
            <div>noise_seed <span style={{color: "white"}}>1001</span></div>
            <div>steps <span style={{color: "white"}}>25</span></div>
            <div>cfg <span style={{color: "white"}}>7.0</span></div>
          </div>
        </NodeCard>
        <NodeCard title="DECODE" x={1760} y={360} w={420} h={240} border="#8C9A3E" dashed={focus < 1.4}>
          <div style={{display: "flex", justifyContent: "space-between", padding: 16}}>
            <div style={{display: "grid", gap: 8}}>
              <Port label="samples" color="#E070C0" />
              <Port label="vae" color="#E07090" />
            </div>
            <Port label="VIDEO" color="#7EB6FF" side="right" />
          </div>
        </NodeCard>
        <div
          style={{
            position: "absolute",
            left: interpolate(focus, [0, 1, 2], [860, 1320, 1840]),
            top: 560,
          }}
        >
          <Chip kind="agent" />
          <div style={{position: "absolute", right: -6, top: -16}}>
            <Tail color={YELLOW} rotate={20} />
          </div>
        </div>
      </Stage>
    </Grid>
  );
}

export function FixScene() {
  const frame = useCurrentFrame();
  const bad = clampFade(frame, 28, 46);
  const agent = clampFade(frame, 40, 56);
  return (
    <Grid>
      <div style={{position: "absolute", left: 120, top: 220, width: 560, height: 520, borderRadius: 28, border: "1px solid #444", background: "#1A1A1A"}}>
        <div style={{position: "absolute", left: 36, top: 200, color: "#8E8E8E", fontFamily: font, fontSize: 42, letterSpacing: "0.08em"}}>
          POSITIVE
        </div>
        <div style={{position: "absolute", right: -8, top: 214, width: 16, height: 16, borderRadius: 16, background: "#E0A050"}} />
      </div>
      <svg width="1920" height="1080" style={{position: "absolute", inset: 0}}>
        <path d="M688 440 C 900 440, 980 520, 1188 430" stroke="#E0A050" strokeWidth="6" fill="none" />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 1180,
          top: 180,
          width: 560,
          height: 640,
          borderRadius: 28,
          background: bad > 0.4 ? "#4A1824" : "#1A1A1A",
          border: `3px solid ${bad > 0.4 ? "#E23B4A" : "#444"}`,
          fontFamily: font,
        }}
      >
        <div style={{padding: "28px 28px 8px", fontSize: 42, fontWeight: 700}}>SAMPLER</div>
        <div style={{padding: "8px 28px", display: "grid", gap: 16, fontSize: 32, color: "#DDD"}}>
          <Port label="model" color="#C9A6E8" />
          <Port label="positive" color="#E0A050" />
          <Port label="negative" color="#E0A050" />
          <Port label="latent_image" color="#E070C0" />
        </div>
      </div>
      <div style={{position: "absolute", left: 860, top: 470, opacity: 1 - agent}}>
        <Chip kind="you" />
        <div style={{position: "absolute", right: -10, top: 8}}>
          <Tail color={LILAC} rotate={80} />
        </div>
      </div>
      <div style={{position: "absolute", left: 980, top: 520, opacity: agent}}>
        <Chip kind="agent" />
        <div style={{position: "absolute", right: 10, top: -18}}>
          <Tail color={YELLOW} rotate={30} />
        </div>
      </div>
    </Grid>
  );
}

const shotList = [
  "1. Dutch-angle climb up the wet concrete stairs, lugs grip the edge as splash kicks hard, trailing leg drives past in the rain.",
  "2. Sole-height push into the manhole splash, steam rising behind the shoe, never holding the still frame for long.",
  "3. Side track along the wet subway platform, train headlights streaking as the shoe lands mid-stride with a sharp puddle splash.",
  "4. Low push to the pair hanging on the wire, rain streaking past the streetlamp flare, soles dripping in the wet glow.",
  "5. Extreme close-up lace cinch on the wet stoop, hands in frame, city bokeh soft behind, toggle pulling tight in the rain.",
  "6. Chase-cam sprint across the bridge deck into the splash, city lights streaking past, one continuous move, never reverse.",
];

const rowSeeds = [1001, 1002, 1003, 1004, 1005, 1006];

export function WorkScene() {
  const frame = useCurrentFrame();
  const t = frame / 60;
  const zoom = interpolate(t, [5.5, 7.05], [0.62, 1.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const shiftX = interpolate(t, [5.5, 7.05], [80, -430], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const shiftY = interpolate(t, [5.5, 7.05], [0, -180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const agentX = interpolate(t, [0.2, 1.6, 3.1, 4.6], [1180, 1240, 620, 520], {
    extrapolateRight: "clamp",
  });
  const agentY = interpolate(t, [0.2, 1.6, 3.1, 4.6], [80, 280, 520, 700], {
    extrapolateRight: "clamp",
  });
  const youToInput = interpolate(t, [5.6, 6.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{background: "#101010", overflow: "hidden"}}>
      <div style={{transform: `translate(${shiftX}px, ${shiftY}px) scale(${zoom})`, transformOrigin: "70% 60%", width: 1920, height: 1080}}>
        <Grid>
          <NodeCard title="LOAD IMAGE" x={30} y={300} w={230} h={210}>
            <div style={{margin: 8, background: "#2A2A2A", fontSize: 11, padding: "4px 6px", borderRadius: 4}}>street_v4.png</div>
            <div style={{height: 110, display: "grid", placeItems: "center", background: "#101820", margin: 8, borderRadius: 8}}>
              <Shoe variant="color" width={140} />
            </div>
            <div style={{textAlign: "center", fontSize: 11, color: "#888"}}>1152 x 928</div>
          </NodeCard>
          <NodeCard title="LOAD MODEL" x={30} y={540} w={230} h={120}>
            <div style={{padding: 10, fontSize: 12, color: "#BBB"}}>
              <Port label="MODEL" color="#7DCE6A" />
              <div style={{height: 6}} />
              <Port label="CLIP" color="#E0A050" />
            </div>
          </NodeCard>
          {rowSeeds.map((seed, index) => {
            const y = 16 + index * 172;
            const ready = clampFade(frame, index * 8, 12 + index * 8);
            const thumb = clampFade(frame, 20 + index * 18, 40 + index * 18);
            const dashed = ready < 0.85 && index > 3;
            return (
              <React.Fragment key={seed}>
                <NodeCard title="PROMPT" x={280} y={y} w={210} h={150} dashed={dashed} opacity={0.4 + ready * 0.6}>
                  <div style={{padding: "6px 8px", fontSize: 9, lineHeight: 1.25, color: "#CCC"}}>{shotList[index]}</div>
                </NodeCard>
                <NodeCard title="IMAGE TO VIDEO" x={510} y={y} w={180} h={150} dashed={dashed} opacity={0.4 + ready * 0.6}>
                  <div style={{padding: 8, fontSize: 11, display: "grid", gap: 4}}>
                    <Port label="first_frame" color="#7EB6FF" />
                    <Port label="last_frame" color="#7EB6FF" />
                  </div>
                </NodeCard>
                <NodeCard title="SAMPLER" x={710} y={y} w={170} h={150} border={index < 4 ? "#E23B4A" : "#3A3A3A"} opacity={0.4 + ready * 0.6}>
                  <div style={{padding: "6px 8px", fontSize: 11, color: "#CCC", display: "grid", gap: 2}}>
                    <div>noise_seed {seed}</div>
                    <div>steps 25</div>
                    <div>cfg 7.0</div>
                    <Port label="LATENT" color="#E070C0" side="right" />
                  </div>
                </NodeCard>
                <NodeCard title="DECODE" x={900} y={y} w={150} h={150} dashed={dashed} opacity={0.4 + ready * 0.6}>
                  <div style={{padding: 8}}>
                    <Port label="VIDEO" color="#7EB6FF" side="right" />
                  </div>
                </NodeCard>
                <NodeCard title="SAVE VIDEO" x={1070} y={y} w={160} h={150} opacity={0.4 + ready * 0.6}>
                  <div style={{margin: 8, height: 96, borderRadius: 8, background: "#101820", overflow: "hidden", display: "grid", placeItems: "center"}}>
                    {thumb > 0.4 ? <Shoe variant={index % 2 ? "color" : "white"} width={120} /> : null}
                  </div>
                </NodeCard>
              </React.Fragment>
            );
          })}
          <div style={{position: "absolute", left: agentX, top: agentY, opacity: 1 - youToInput}}>
            <Chip kind="agent" scale={0.8} />
          </div>
          <div style={{position: "absolute", left: 560, top: 430, opacity: 1 - youToInput}}>
            <Chip kind="you" scale={0.85} />
          </div>
        </Grid>
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 430,
            height: 1080,
            background: "#161616",
            borderLeft: "1px solid #2A2A2A",
            color: "#E8E8E8",
            fontFamily: font,
            padding: "28px 22px",
          }}
        >
          <div style={{fontSize: 22, fontWeight: 650, letterSpacing: "-0.03em", lineHeight: 1.25}}>
            <span style={{display: "inline-block", background: "#2A2A2A", borderRadius: 10, padding: "2px 8px", fontSize: 12, marginRight: 8}}>
              Load Image
            </span>
            make cinematic shots for a promo video
          </div>
          <div style={{marginTop: 22, color: "#CFCFCF", fontSize: 15, lineHeight: 1.35}}>
            Locked the steam still you picked.
          </div>
          <div style={{marginTop: 8, color: "#CFCFCF", fontSize: 15}}>
            Writing a six-shot list for image-to-video.
          </div>
          <div style={{marginTop: 18, fontSize: 13, color: "#AAA"}}>Shot list</div>
          {shotList.map((line) => (
            <div key={line} style={{marginTop: 8, fontSize: 13, lineHeight: 1.3, color: "#DDD"}}>
              {line}
            </div>
          ))}
          <div style={{marginTop: 18, fontSize: 15}}>Six shots locked.</div>
          <div style={{fontSize: 15}}>Ready when you want the cut.</div>
          <div style={{marginTop: 10, color: YELLOW, fontSize: 15}}>Done. Want an animatic cut in order?</div>
          <div style={{position: "absolute", left: 22, right: 22, bottom: 28, height: 84, borderRadius: 18, background: "#2A2A2A"}}>
            <div style={{position: "absolute", left: 16, bottom: 14, fontSize: 28, color: "#BBB"}}>+</div>
            <div style={{position: "absolute", right: 12, bottom: 12}}>
              <SendButton />
            </div>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 1180,
            top: 760 + youToInput * 40,
            opacity: youToInput,
          }}
        >
          <Chip kind="you" />
          <div style={{position: "absolute", right: 24, top: -18}}>
            <Tail color={LILAC} rotate={20} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

function HeroFrame({
  children,
  words,
  side,
}: {
  children: React.ReactNode;
  words?: string[];
  side?: "left" | "right";
}) {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 50], [1.08, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });
  return (
    <AbsoluteFill style={{background: PLATE, overflow: "hidden"}}>
      <div style={{position: "absolute", inset: 70, overflow: "hidden", transform: `scale(${scale})`}}>
        {children}
      </div>
      {words && side ? (
        <div
          style={{
            position: "absolute",
            top: "50%",
            [side]: side === "left" ? 36 : 48,
            transform: "translateY(-50%)",
            color: "white",
            fontFamily: font,
            fontWeight: 700,
            fontSize: 150,
            lineHeight: 0.88,
            letterSpacing: "-0.045em",
          }}
        >
          {words.map((word) => (
            <div key={word}>{word}</div>
          ))}
        </div>
      ) : null}
    </AbsoluteFill>
  );
}

function Stairs() {
  return (
    <AbsoluteFill style={{background: "#14181c"}}>
      {[0, 1, 2, 3].map((step) => (
        <div
          key={step}
          style={{
            position: "absolute",
            left: -40 + step * 30,
            top: 520 - step * 90,
            width: 980,
            height: 120,
            background: `rgb(${92 + step * 8},${96 + step * 6},${98 + step * 4})`,
            transform: "skewX(-18deg)",
            borderTop: "2px solid rgba(255,255,255,0.25)",
          }}
        />
      ))}
    </AbsoluteFill>
  );
}

export function StairsScene() {
  const frame = useCurrentFrame();
  return (
    <HeroFrame words={["ASK", "DRAFT", "SHIP"]} side="left">
      <div style={{position: "absolute", left: 620, top: 0, width: 1180, height: 940, overflow: "hidden", background: "#101418"}}>
        <Stairs />
        <Rain frame={frame} count={28} />
        <div style={{position: "absolute", left: 180, top: 430, transform: "rotate(-8deg)"}}>
          <Shoe variant="color" width={460} />
        </div>
        {Array.from({length: 14}, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 300 + ((i * 37 + frame * 3) % 220),
              top: 560 + (i % 5) * 16,
              width: 8,
              height: 8,
              borderRadius: 8,
              background: "rgba(255,255,255,0.7)",
            }}
          />
        ))}
      </div>
    </HeroFrame>
  );
}

export function WireScene() {
  const frame = useCurrentFrame();
  return (
    <HeroFrame words={["ASK", "DRAFT", "SHIP"]} side="left">
      {/* no-neon-exempt: light inside a generated picture shown in the film, not a UI style */}
      <div style={{position: "absolute", left: 640, top: 40, width: 1160, height: 860, overflow: "hidden", background: "radial-gradient(circle at 70% 30%, #3A3428, #10141c 60%)"}}>
        <Rain frame={frame} count={30} />
        <div style={{position: "absolute", left: 40, top: 180, width: 1000, height: 8, background: "#2C2C2C", transform: "rotate(-6deg)"}} />
        <div style={{position: "absolute", left: 280, top: 188, width: 2, height: 90, background: "#666"}} />
        <div style={{position: "absolute", left: 560, top: 160, width: 2, height: 110, background: "#666"}} />
        <div style={{position: "absolute", left: 120, top: 240, transform: "rotate(16deg)"}}>
          <Shoe variant="color" width={340} />
        </div>
        <div style={{position: "absolute", left: 430, top: 250, transform: "rotate(-12deg) scaleX(-1)"}}>
          <Shoe variant="color" width={360} />
        </div>
        {/* no-neon-exempt: light inside a generated picture shown in the film, not a UI style */}
        <div style={{position: "absolute", right: 80, top: 80, width: 180, height: 180, borderRadius: 180, background: "radial-gradient(circle, rgba(255,220,140,0.9), transparent 70%)"}} />
      </div>
    </HeroFrame>
  );
}

export function EndToEndScene() {
  const frame = useCurrentFrame();
  return (
    <HeroFrame words={["ONE", "TO", "SIX"]} side="right">
      <div style={{position: "absolute", left: 0, top: 40, width: 1180, height: 860, overflow: "hidden", background: "#101418"}}>
        <Stairs />
        <Rain frame={frame} count={22} />
        <div style={{position: "absolute", left: 360, top: 180, transform: "rotate(-18deg)"}}>
          <Sole width={340} />
        </div>
        {/* no-neon-exempt: light inside a generated picture shown in the film, not a UI style */}
        <div style={{position: "absolute", right: 80, top: 40, width: 260, height: 260, borderRadius: 200, background: "radial-gradient(circle, rgba(255,255,255,0.55), transparent 68%)"}} />
      </div>
    </HeroFrame>
  );
}

export function LocalScene() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#101418", overflow: "hidden"}}>
      <Rain frame={frame} count={24} />
      <div style={{position: "absolute", left: 0, right: 0, bottom: 180, height: 220, background: "#3E342C", transform: "skewY(-4deg)"}} />
      <div style={{position: "absolute", left: 80, right: 80, bottom: 80, height: 160, background: "#2A241F"}} />
      <div style={{position: "absolute", left: 220, bottom: 150}}>
        <Shoe variant="color" width={620} />
      </div>
      <div style={{position: "absolute", left: 760, bottom: 180, transform: "scale(0.82)"}}>
        <Shoe variant="color" width={420} />
      </div>
      <div style={{position: "absolute", left: "50%", top: "38%", transform: "translate(-50%, -50%)"}}>
        <ChipStack words={["FAST", "AND"]} frame={frame} />
      </div>
    </AbsoluteFill>
  );
}

function ChipStack({words, frame}: {words: string[]; frame: number}) {
  return (
    <div>
      {words.map((word, index) => {
        const o = clampFade(frame, index * 6, 8 + index * 6);
        return (
          <div
            key={word}
            style={{
              opacity: o,
              margin: "8px auto",
              width: "fit-content",
              background: YELLOW,
              color: INK,
              fontFamily: font,
              fontWeight: 800,
              fontSize: 72,
              letterSpacing: "0.04em",
              padding: "6px 22px",
              borderRadius: 18,
              transform: "skewX(-12deg)",
            }}
          >
            {word}
          </div>
        );
      })}
    </div>
  );
}

export function CloudScene({close = false}: {close?: boolean}) {
  const frame = useCurrentFrame();
  const scale = close ? 1.18 : 1;
  return (
    <AbsoluteFill style={{background: "#0E1218", overflow: "hidden"}}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale})`,
          background:
            "linear-gradient(#151b24, #0E1218 40%), repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(255,255,255,0.04) 81px)",
        }}
      />
      {Array.from({length: 8}, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: ((i * 220 - frame * (close ? 8 : 4)) % 2100) - 100,
            top: 180 + (i % 3) * 28,
            width: 180,
            height: 6,
            background: i % 2 ? "rgba(255,80,60,0.8)" : "rgba(255,220,160,0.75)",
            filter: "blur(1px)",
          }}
        />
      ))}
      <div style={{position: "absolute", left: close ? 280 : 160, bottom: close ? 120 : 160, transform: `rotate(${close ? -6 : -2}deg)`}}>
        <Shoe variant="color" width={close ? 760 : 520} />
      </div>
      <div style={{position: "absolute", left: 0, right: 0, bottom: 70, height: 90, background: "linear-gradient(#1C242C, #0C1014)"}} />
      <div style={{position: "absolute", left: "50%", top: "46%", transform: "translate(-50%, -50%)"}}>
        <ChipStack words={["FAST", "AND", "SHARP"]} frame={frame} />
      </div>
    </AbsoluteFill>
  );
}

export function EndScene() {
  const frame = useCurrentFrame();
  const chip = clampFade(frame, 4, 14);
  const letters = interpolate(frame, [6, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  return (
    <AbsoluteFill style={{background: PLATE}}>
      <div style={{position: "absolute", left: "50%", top: 360, transform: "translateX(-50%)", opacity: chip}}>
        <div
          style={{
            background: YELLOW,
            color: INK,
            fontFamily: font,
            fontWeight: 800,
            letterSpacing: "0.14em",
            fontSize: 28,
            padding: "12px 22px",
            borderRadius: 16,
            transform: "skewX(-14deg)",
          }}
        >
          <span style={{display: "inline-block", transform: "skewX(14deg)"}}>NOW IN</span>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 470,
          transform: `translateX(-50%) scaleX(${0.2 + letters * 0.8})`,
          opacity: letters,
        }}
      >
        <Wordmark color={YELLOW} height={150} />
      </div>
    </AbsoluteFill>
  );
}
