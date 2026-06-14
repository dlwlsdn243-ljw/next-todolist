type CreateUserProps = {
    todo:string;
    date:string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onCreate: () => void;
}

export default function CreateUser({todo, date, onChange, onCreate}: CreateUserProps){
    return(
        <div>
            <input className="border border-gray-300 p-2 mr-2"
                type="text" 
                name="todo" 
                value={todo} 
                onChange={onChange}
                placeholder="오늘 할일" />

            <input className="border border-gray-300 p-2 mr-2"
                type="date" 
                name="date" 
                onChange={onChange}
                value={date} />

            <button className="px-2 py-1 text-sm bg-green-500 text-white
                               rounded hover:bg-green-700 cursor-pointer mx-3"
                onClick={onCreate}>
                추가하기
            </button>


        </div>
    )
}