import { USER } from "@/data/portfolio";
import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel";

export function About() {
  return (
    <Panel id="about">
      <PanelHeader>
        <PanelTitle>About</PanelTitle>
      </PanelHeader>
      <PanelContent className="space-y-4">
        <p className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
          {USER.greeting}
          <span
            aria-hidden="true"
            className="ml-1.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-foreground/80 align-baseline"
          />
        </p>

        <div className="space-y-3 text-sm leading-7 text-muted-foreground sm:text-[15px]">
          <p>
            I am a software engineer based in{" "}
            <span className="font-medium text-foreground">
              {USER.location}
            </span>
            , currently working as a full-stack developer at{" "}
            <span className="font-medium text-foreground">{USER.company}</span>,
            shipping core web features, payment gateway integrations, and custom
            CMS platforms, while studying Information Systems at{" "}
            <span className="font-medium text-foreground">
              Dian Nuswantoro University
            </span>
            .
          </p>
          <p>{USER.about[1]}</p>
        </div>
      </PanelContent>
    </Panel>
  );
}
