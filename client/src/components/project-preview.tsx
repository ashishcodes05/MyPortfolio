import { TbStack2, TbCloud, TbListDetails } from "react-icons/tb";
import { Screenshot } from "./screenshot";
import type { Project } from "@/data/portfolio";

export function ProjectPreview({ kind }: { kind: Project["kind"] }) {
  if (kind !== "queue") return <Screenshot kind={kind}/>;
  return (
    <div className="preview preview-queue" role="img" aria-label="Illustration of queued jobs grouped into batches for object storage">
      <div className="preview-grid"/>
      <div className="pipeline" aria-hidden="true">
        <span><TbListDetails/>Jobs</span><i/>
        <span><TbStack2/>Batch</span><i/>
        <span><TbCloud/>Store</span>
      </div>
      <span className="preview-caption">Illustrative preview</span>
    </div>
  );
}
