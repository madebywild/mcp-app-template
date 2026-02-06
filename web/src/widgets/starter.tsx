import "@/index.css";

import { mountWidget } from "skybridge/web";
import { useToolInfo } from "../helpers";
import { Widget } from "../widget";

function Starter() {
  const { output } = useToolInfo<"starter">();

  const title =
    (output as { title?: string } | undefined)?.title ?? "MCP App Starter";
  const description =
    (output as { description?: string } | undefined)?.description ??
    "Use this starter to build domain-specific ChatGPT and MCP app experiences.";

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
      <div className="mt-4 text-sm">
        <p>
          This placeholder widget demonstrates a working UI. Replace it with
          your own widget implementation and tools.
        </p>
      </div>
    </div>
  );
}

mountWidget(
  <Widget>
    <Starter />
  </Widget>,
);
