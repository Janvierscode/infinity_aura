import { StudioBoard } from "@/components/site/studio-board";
export default async function Problems({searchParams}: {searchParams: Promise<{recorded?:string}>}) {
  return <>{(await searchParams).recorded === "1" && <p role="status">Your interest has been recorded.</p>}<StudioBoard problems /></>;
}
