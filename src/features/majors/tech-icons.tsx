import Image from "next/image";

/** 기술 이름과 public/tech의 파일 이름. 여기에 없는 기술은 아이콘을 보여주지 않는다. */
const ICON_FILES: Record<string, string> = {
  HTML: "html",
  CSS: "css",
  JS: "js",
  React: "react",
  Java: "java",
  "Spring Boot": "server",
  MySQL: "database",
  Linux: "linux",
  Docker: "docker",
  AWS: "aws",
  Swift: "swift",
  "Apple HIG": "apple",
  Figma: "figma",
  Unity: "unity",
  "C#": "csharp",
  Dart: "dart",
  Flutter: "flutter",
  Python: "python",
  PyTorch: "pytorch",
  "Raspberry Pi": "raspberrypi",
  Android: "android",
  Kotlin: "kotlin",
  "C++": "cpp",
  Network: "network",
};

/** 기술 이름은 옆에 글자로도 나오므로 아이콘은 꾸밈으로만 쓴다. */
export function TechIcons({ skills }: { skills: string[] }) {
  const files = skills.flatMap((skill) => ICON_FILES[skill] ?? []);
  if (files.length === 0) return null;
  return (
    <div aria-hidden className="flex flex-wrap gap-2.5">
      {files.map((file) => (
        <span
          key={file}
          className="rounded-md bg-surface shadow-raised inset-ring inset-ring-[#d7e1ec]"
        >
          <Image
            src={`/tech/${file}.svg`}
            alt=""
            width={56}
            height={56}
            className="size-14"
          />
        </span>
      ))}
    </div>
  );
}
