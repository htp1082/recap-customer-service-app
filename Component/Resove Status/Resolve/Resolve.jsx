import React from 'react';
import ResolveStatus from '../ResolveStatus/ResolveStatus';

const Resolve = ({resolve}) => {
    // console.log(resolve)
    return (
        <div>
            {resolve.map((item,index) => <ResolveStatus key={index} item={item}></ResolveStatus>)}
        </div>
    );
};

export default Resolve;