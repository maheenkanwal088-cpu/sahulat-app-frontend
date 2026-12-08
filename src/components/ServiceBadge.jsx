import Icon from "./Icon.jsx";
import { serviceFor } from "../utils/services.js";

export default function ServiceBadge({ category, size = "h-12 w-12" }) {
  const s = serviceFor(category);
  return (
    <span className={`grid shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-md transition duration-300 group-hover:-rotate-6 group-hover:scale-110 ${s.grad} ${size}`}>
      <Icon name={s.icon} className="h-1/2 w-1/2" />
    </span>
  );
}
