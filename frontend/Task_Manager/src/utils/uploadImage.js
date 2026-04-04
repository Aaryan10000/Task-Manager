import { API_PATHS } from "./apiPaths";
import axiosInstance from "./axiosInstance";

const UploadImage = async (imageFile) => {
    const formData = new FormData();
    // Append image file to form data
    formData.append("image", imageFile);

    try {
        const response = await axiosInstance.post(API_PATHS.IMAGE.UPLOAD_IMAGE, formData, {
            headers: {
                // Let browser set multipart boundary automatically
                "Content-Type": "multipart/form-data",
            },
        });
        return response.data; // Return response data
    } catch (error) {
        console.error("Error uploading the image: ", error);
        throw error; // Rethrow error for handling
    };
};



export default UploadImage;