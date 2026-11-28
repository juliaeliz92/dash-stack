import { X } from "lucide-react"

function Pills({items, id}: {items: string[] | React.ReactNode[], id: string}) {
  return (
    <div className="flex flex-wrap gap-2" id={id}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
          {item}
          <X className="ml-2 w-3 h-3 cursor-pointer" />
        </div>
      ))}
    </div>
  );
}

export default Pills