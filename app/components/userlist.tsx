import { useRef, useState } from "react"
import Userlist1 from "./userlist1";
import { Students } from "../users/users";
import CreateUser from "./createUser";

export default function Userlist(){

    const [users, setUsers] = useState(Students)

    const nextId = useRef(4);

    const [input, setInput] = useState({
        todo: '',
        date: ''
    });

    const {todo, date} = input;

    const onChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        setInput({
            ...input,
            [e.target.name] : e.target.value
        })
    }    

    const onCreate = ()=>{
        // onChange() 에서 입력받은 객체를 users 추가
        const user = {
            id: nextId.current,
            todo : todo,
            date: date,
            active: true
        }

        // 기존 users에 추가
        setUsers([...users].concat(user));
        nextId.current += 1;

        setInput({
            todo:'',
            date:''
        });
    }

    // 삭제 설정
    const onRemove = (id: number) =>{
        // users.id 값과 파라미터의 id이 일치하지 않는 요소만 추출하여 리턴
        setUsers(users.filter(user => user.id !== id));
    }
    
    // 토글설정 onToggle()설정
    const onToggle = (id: number) => {
        // 현재 클릭한 id의 active값을 자신의 값과 반대로 설정
        setUsers(
            users.map(user=> user.id === id ? {...user, active: !user.active} : user)
        )
    }

    return(
        <div>
            {/* user를 등록할 input => CreateUser 컴포넌트 생성 */}
            <CreateUser todo={todo} date={date} onChange={onChange} onCreate={onCreate} />


            {/* 출력에 필요한 컴포넌트 UserList1 생성 */}
            <Userlist1 users={users} onRemove={onRemove} onToggle={onToggle} />
        </div>
    )
}