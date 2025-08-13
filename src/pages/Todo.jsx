import { useState } from "react";

function Todo() {
  // js
  const [isEdit, setIsEdit] = useState(false);
  const [TodosArr, setTodosArr] = useState([]);
  const Todos = [
    { id: 0, title: "할일제목1", content: "할일내용1" },
    { id: 1, title: "할일제목2", content: "할일내용2" },
    { id: 2, title: "할일제목3", content: "할일내용3" },
    { id: 3, title: "할일제목4", content: "할일내용4" },
    { id: 4, title: "할일제목5", content: "할일내용5" },
  ];
  const handleEdit = () => {
    console.log(isEdit);
    setIsEdit(!isEdit);
  };
  const handleSubmit = e => {
    e.preventDefault();
  };
  const handleCancel = () => {
    setIsEdit(!isEdit);
  };
  const handleEditAdd = e => {
    const temp = e.target.value;
    const arr = [...Todos, { title: temp }];
    setIsEdit(!isEdit);
  };

  // jsx
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>할일</label>
        <input type="text" />
        <button type="submit">제출</button>
      </form>
      <div className="TodoList">
        <ul>
          {isEdit ? (
            <>
              <input type="text" />
              <button onClick={handleEditAdd}>수정</button>
              <button onClick={handleCancel}>취소</button>
            </>
          ) : (
            Todos.map(item => (
              <li key={item.id}>
                {item.title}
                <button onClick={handleEdit}>수정</button>
                <button>삭제</button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default Todo;
