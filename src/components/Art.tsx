import { art } from "@/config/art";
export default function Art({ k }: { k: string }) {
  return <svg className="art" viewBox="0 0 240 150" role="presentation" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art[k] }} />;
}
