// import React from 'react'
// import { useRef,useState } from 'react'
// import {LuUser, LuUpload, LuTrash} from 'react-icons/lu';  
// const ProfilePhotoSelector = ({ image, setImage }) => {
//     const inputRef = useRef(null);
//     const [previewUrl, setPreviewUrl] = useState(null);

//     const handleImageChange = (e) => {
//         const file = e.target.files[0];
//         if(file){
//             //update the image state
//             setImage(file);

//             //generate a preview URL fromt the file
//             const preview= URL.createObjectURL(file);
//             setPreviewUrl(preview);
//         }
//     };

//     const handleRemoveImage = ()=>{
//         setImage(null);
//         setPreviewUrl(null);
//     };
//     const onChoosefile = ()=>{
//         inputRef.current.click();
//     }
//   return (
//     <div className = "flex justify-center mb-6">
//       <input
//       type="file"
//         accept="image/*"
//         ref={inputRef}
//         onChange = {handleImageChange}
//         className= "hidden"
//       />
//       {!image?(
//         <div className="w-20 h-20 flex items-center justify-center bg-purple-100 rounded-full relative">
//             <LuUser className="text-4xl text-primary"/>
//             <button
//             type="button"
//             className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer"
//             onClick = {onChoosefile}
//             >
//             <LuUpload />
//             </button>
//         </div>
//       ):(
//         <div className="relative">
//             <img 
//             src={previewUrl}
//              alt="Profile Preview"
//              className="w-20 h-20 rounded-full object-cover" 
//              />
//             <button
//             type="button"
//             className="w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer"
//             onClick={handleRemoveImage}
//             >
//             <LuTrash />
//             </button>
//         </div>
//       )}
//     </div>
//   )
// }

// export default ProfilePhotoSelector


// import React, { useEffect, useRef, useState } from 'react';
// import { LuUser, LuUpload, LuTrash } from 'react-icons/lu';

// const ProfilePhotoSelector = ({ image, setImage }) => {
//   const inputRef = useRef(null);
//   const [previewUrl, setPreviewUrl] = useState(null);

//   // ✅ Load image from localStorage on initial render
//   useEffect(() => {
//     const savedPreview = localStorage.getItem('profilePreview');
//     if (savedPreview) {
//       setPreviewUrl(savedPreview);
//     }
//   }, []);

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setImage(file);

//       // ✅ Generate and set preview URL
//       const preview = URL.createObjectURL(file);
//       setPreviewUrl(preview);

//       // ✅ Store preview URL in localStorage
//       localStorage.setItem('profilePreview', preview);
//     }
//   };

//   const handleRemoveImage = () => {
//     setImage(null);
//     setPreviewUrl(null);

//     // ✅ Remove from localStorage
//     localStorage.removeItem('profilePreview');
//   };

//   const onChoosefile = () => {
//     inputRef.current.click();
//   };

//   return (
//     <div className="flex justify-center mb-6">
//       <input
//         type="file"
//         accept="image/*"
//         ref={inputRef}
//         onChange={handleImageChange}
//         className="hidden"
//       />
//       {!previewUrl ? (
//         <div className="w-20 h-20 flex items-center justify-center bg-purple-100 rounded-full relative">
//           <LuUser className="text-4xl text-primary" />
//           <button
//             type="button"
//             className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer"
//             onClick={onChoosefile}
//           >
//             <LuUpload />
//           </button>
//         </div>
//       ) : (
//         <div className="relative">
//           <img
//             src={previewUrl}
//             alt="Profile Preview"
//             className="w-20 h-20 rounded-full object-cover"
//           />
//           <button
//             type="button"
//             className="w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer"
//             onClick={handleRemoveImage}
//           >
//             <LuTrash />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProfilePhotoSelector;

import React, { useRef, useContext, useState, useEffect } from 'react';
import { LuUser, LuUpload, LuTrash } from 'react-icons/lu';
import { UserContext } from '../../context/UserContext';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths'; // Adjust the import path as needed

const ProfilePhotoSelector = () => {
  const inputRef = useRef(null);
  const { user, updateUser } = useContext(UserContext);
  const [previewUrl, setPreviewUrl] = useState(user?.profileImageUrl || null);

  useEffect(() => {
    if (user?.profileImageUrl) {
      setPreviewUrl(user.profileImageUrl);
    }
  }, [user]);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        const formData = new FormData();
        formData.append('image', file);

       const response= await axiosInstance.post(API_PATHS.IMAGE.UPLOAD_IMAGE, formData);


        const imageUrl = response.data.imageUrl;
        setPreviewUrl(imageUrl);

        // ✅ Update user on frontend
        updateUser({ ...user, profileImageUrl: imageUrl });

        // ✅ Optional: Send this image URL to backend to update user's profile
        await axiosInstance.put(API_PATHS.AUTH.UPDATE_PROFILE_IMAGE, { imageUrl });

      } catch (error) {
        console.error('Image upload failed:', error);
      }
    }
  };

  const handleRemoveImage = async () => {
    setPreviewUrl(null);
    updateUser({ ...user, profileImageUrl: null });

    // Optional: clear image on backend
    await axiosInstance.put(API_PATHS.AUTH.UPDATE_PROFILE_IMAGE, { imageUrl: null });
  };

  const onChooseFile = () => {
    inputRef.current.click();
  };

  return (
    <div className="flex justify-center mb-6">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />
      {!previewUrl ? (
        <div className="w-20 h-20 flex items-center justify-center bg-purple-100 rounded-full relative">
          <LuUser className="text-4xl text-primary" />
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer"
            onClick={onChooseFile}
          >
            <LuUpload />
          </button>
        </div>
      ) : (
        <div className="relative">
          <img
            src={previewUrl}
            alt="Profile Preview"
            className="w-20 h-20 rounded-full object-cover"
          />
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer"
            onClick={handleRemoveImage}
          >
            <LuTrash />
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfilePhotoSelector;
