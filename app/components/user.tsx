import { userType } from "../type/data"

type userProps = {
    user : userType;
    onRemove: (id: number) => void;
    onToggle: (id: number) => void;
}

export default function User({user, onRemove, onToggle}: userProps){
    return(
        <div className="flex justify-between items-center bg-cyan-300 pl-2">
            <b onClick={()=> onToggle(user.id)}
               style={{textDecoration: user.active ? "none" : "line-through",
                       color: user.active ? "black" : "gray",}}>
                {user.id} . {user.todo}
            </b>
            <span>{user.date}</span>
            <button className="px-2 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-700
                mx-3 my-3 cursor-pointer"
                onClick={() => onRemove(user.id)}>
                x
            </button>
        </div>
    )
}