import { Link } from "react-router-dom";

const Brand = () => (
  <Link to="/" className="flex items-center gap-2.5">
    <span className="bg-action font-voice rounded-control grid h-9 w-9 place-items-center pb-0.5 text-[1.5rem] leading-none text-white">
      م
    </span>
    <span className="font-voice text-voice text-fg leading-none">
      مُتابعي<span className="text-saffron">.</span>
    </span>
  </Link>
);
export default Brand;
