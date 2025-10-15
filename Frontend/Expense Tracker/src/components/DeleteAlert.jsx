// import React from 'react'

// const DeleteAlert = ({content,onDelete}) => {
//   return (
//     <div>
//         <p className='text-sm'>{content}</p>

//         <div className='flex justify-end mt-6'>
//             <button
//             type="button"
//             className='add-btn add-btn-fill'
//             onClick={onDelete}
//             >
//               Delete
//             </button>
//         </div>
      
//     </div>
//   )
// }

// export default DeleteAlert


import React from 'react';

const DeleteAlert = ({ content, onDelete, onCancel }) => {
  return (
    <div>
      <p className="text-sm">{content}</p>

      <div className="flex justify-end mt-6 space-x-3">
        <button
          type="button"
          className="px-4 py-2 text-sm bg-gray-200 text-black rounded hover:bg-gray-300"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="button"
          className="px-4 py-2 text-sm bg-primary text-white rounded hover:bg-red-700"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default DeleteAlert;
