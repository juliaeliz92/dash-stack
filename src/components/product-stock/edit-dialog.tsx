import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Field,
    FieldLabel,
} from "@/components/ui/field"
import { Pills } from "@/components"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { SquarePen, ImageUp } from "lucide-react"
import "./edit-dialog.css"
import { orderTypeValues } from "@/constants"

function EditDialog() {
    const colors = ["#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF", "aliceblue"]
    const colorPills = colors.map((color, index) => (
        <div
            key={index}
            className="w-6 h-6 rounded-full border border-gray-300 cursor-pointer"
            style={{ backgroundColor: color }}
        />
    ))
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" className="w-full">
                    <SquarePen className="h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] md:max-w-[700px]">
                <DialogHeader>
                    <DialogTitle>Edit Product Stock</DialogTitle>
                    <DialogDescription>
                        Make changes to the product stock information below.
                    </DialogDescription>
                </DialogHeader>
                <form>
                    <div className="py-4">
                        <div className="grid grid-cols-12 items-center gap-4 mb-4">
                            <div className="placeholder-container col-span-4 flex justify-center items-center">
                                <img src={`https://placehold.co/400`} alt="Product Image Placeholder" className="col-span-1 w-20 h-20 rounded-md transition duration-300 ease-in-out opacity-100 backface-hidden" />
                                <div className="middle transition duration-300 ease-in-out cursor-pointer opacity-0 top-[50%] left-[50%] absolute translate-x-[-50%] translate-y-[-50%] text-center flex flex-col justify-center items-center gap-1">
                                    <ImageUp className="h-6 w-6 text-gray-500" />
                                </div>
                            </div>
                            <div className="col-span-8">
                                <Field>
                                    <FieldLabel htmlFor="productName" className="text-sm font-medium">
                                        Product Name
                                    </FieldLabel>
                                    <Input
                                    id="productName"
                                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                                    />
                                </Field>
                            </div>
                        </div>
                        <div className="grid grid-cols-12 items-center gap-4">
                            <div className="col-span-6 text-left text-sm font-medium">
                                <Field>
                                    <FieldLabel htmlFor="productCategory" className="text-sm font-medium">
                                        Product Category
                                    </FieldLabel>
                                    <Select name="productCategory">
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Category</SelectLabel>
                                            {orderTypeValues.map((option) => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                                </Field>
                            </div>
                            <div className="col-span-6 text-left text-sm font-medium">
                                <Field>
                                    <FieldLabel htmlFor="productPrice" className="text-left text-sm font-medium">
                                        Product Price
                                    </FieldLabel>
                                    <Input
                                        id="productPrice"
                                        type="number"
                                        min={0}
                                        className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                                    />
                                </Field>
                            </div>
                        </div>
                        <div className="grid grid-cols-12 items-center gap-4 mt-4">
                            <div className="col-span-6 text-left text-sm font-medium">
                                <Field>
                                    <FieldLabel htmlFor="productPieces" className="text-left text-sm font-medium">
                                        Product Pieces
                                    </FieldLabel>
                                    <Input
                                        id="productPieces"
                                        type="number"
                                        min={0}
                                        step={1}
                                        className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                                    />
                                </Field>
                            </div>
                            <div className="col-span-12 md:col-span-6 text-left text-sm font-medium flex flex-col gap-2">
                                <Field>
                                    <FieldLabel htmlFor="availableColors" className="text-sm font-medium">
                                        Available Colors
                                    </FieldLabel>
                                    <Pills items={colorPills} id="availableColors"/>
                                </Field>
                            </div>
                            <div className="col-span-12 text-left text-sm font-medium flex flex-col md:flex-row gap-2">
                                <Field className="w-[75%] mb-2">
                                    <FieldLabel htmlFor="addColor" className="text-sm font-medium">
                                        Add Color by Name or Hex Code
                                    </FieldLabel>
                                    <Input
                                        id="addColor"
                                        type="text"
                                        placeholder="Enter color name or hex code"
                                        className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                                    />
                                    <Button className="max-w-[100px]">Add Color</Button>
                                </Field>
                                <Field className="w-[75%]">
                                    <FieldLabel htmlFor="colorPicker" className="text-sm font-medium">
                                        Add Color with Color Picker
                                    </FieldLabel>
                                    <Input
                                        id="colorPicker"
                                        type="color"
                                        className="mt-1 rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                                    />
                                    <Button className="max-w-[100px]">Add Color</Button>
                                </Field>
                            </div>
                        </div>
                    </div>
                </form>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="submit">Save changes</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default EditDialog