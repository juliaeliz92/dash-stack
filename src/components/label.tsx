import { type labelColor } from "@/types";

function Label({ label, labelList, className }: { label: string, labelList: labelColor[], className?: string }) {
 
  const labelColor = labelList.find((l) => l.value === label.toLowerCase());

  return (
    <div className={`flex items-center justify-center p-1 rounded ${labelColor?.backgroundColor || "bg-gray-200"} ${className || ""}`}>
      <span className={`text-[0.7rem] font-medium ${labelColor?.textColor || "text-gray-700"}`}>{label[0].toUpperCase()+label.slice(1)}</span>
    </div>
  );
}

export default Label;