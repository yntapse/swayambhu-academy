"use client";

type StitchFrameProps = {
  src: string;
  title: string;
};

export function StitchFrame({ src, title }: StitchFrameProps) {
  return (
    <main className="stitch-shell">
      <iframe
        className="stitch-frame"
        src={src}
        title={title}
        onLoad={(event) => event.currentTarget.contentWindow?.scrollTo(0, 0)}
      />
    </main>
  );
}
