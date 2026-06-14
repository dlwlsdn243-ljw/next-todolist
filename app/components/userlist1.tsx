import { userType } from "../type/data";
import User from "./user";

type userProps = {
    users: userType[];
    onRemove:(id:number) => void;
    onToggle:(id:number) => void;
}

export default function Userlist1({users, onRemove, onToggle}: userProps){
    return(
        <div>
            <h2 className="font-bold m-2 ">일정관리</h2>
            {
                users.map (user =>(
                    <User user={user} key={user.id} onRemove={onRemove} onToggle={onToggle} />
                ))
            }
        </div>
    )
}