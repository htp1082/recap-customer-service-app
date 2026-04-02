import React from 'react';
import TaskStatus from '../TaskStatus/TaskStatus';

const Task = ({completed,resolveHandler,resolveCount,setResolveCount,decreaseCount,completedRemove}) => {
    // console.log(completed)
    return (
       <>
       <div>
          {completed.map((comp,index) => <TaskStatus key={index} comp={comp} resolveHandler={resolveHandler} resolveCount={resolveCount} setResolveCount={setResolveCount} decreaseCount={decreaseCount} completedRemove={completedRemove}><p>Select a ticket to add to Task Status</p></TaskStatus>)}
       </div>
       </>
    );
};

export default Task;