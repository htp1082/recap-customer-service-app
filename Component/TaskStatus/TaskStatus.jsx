import React, { useState } from 'react';
import { toast } from 'react-toastify';

const TaskStatus = ({comp,resolveHandler,resolveCount,setResolveCount,decreaseCount,completedRemove,id}) => {
    // console.log(comp)
 
    const taskHandler =(t)=>{
        setResolveCount(resolveCount+1)
        console.log(resolveCount)
        resolveHandler(t)
        decreaseCount()
        completedRemove(t.id)
        toast("Complete")
    }
    const {title} = comp
    return (
        <div className='bg-white mt-5 p-5 rounded-xl '>
            <h1 className='text-xl font-medium'>{title}</h1>
            <button onClick={()=> taskHandler(comp)} className='btn w-full bg-green-400 mt-3'>Complete</button>
        </div>
    );
};

export default TaskStatus;