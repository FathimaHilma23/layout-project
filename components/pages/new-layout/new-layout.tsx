export default function NewLayoutPage() {
    return (
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-4 h-[535]">
            <div className={"hidden lg:col-span-1 lg:block bg-blue-400 "}>1</div>
            <div className={"col-span-3 bg-blue-400 "}>2</div>
            <div className={"hidden sm:col-span-1 sm:block bg-blue-400"}>3</div>
        </div>
    )
}