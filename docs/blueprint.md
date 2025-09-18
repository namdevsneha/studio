# **App Name**: HerHealth AI

## Core Features:

- Image Upload: Allow users to upload ultrasound breast cancer images (JPG/PNG/DICOM).
- Segmentation Mask Prediction: Call the backend API with the uploaded image to get the predicted segmentation mask from the pre-trained model in Google Colab.
- Prediction Results Display: Display the uploaded ultrasound image next to the predicted segmentation mask. Allow overlaying the mask on the original image. Show prediction confidence score.
- General Awareness Section: Provide general awareness information about breast health and early symptoms with educational infographics or icons.
- Doctor Dashboard: Provide role-based access for doctors to log in and view past predictions, patient-uploaded images, and masks. Use Firebase Authentication.
- Symptom Checker Tool: AI tool will review reported symptoms, compare those symptoms to a database of known breast cancer symptoms, and generate a probability score representing the likelihood of cancer based on those factors.

## Style Guidelines:

- Primary color: Soft lavender (#E6E6FA) to evoke calmness and trust.
- Background color: Very light grey (#F5F5F5), nearly white, for a clean and professional feel.
- Accent color: Muted teal (#70A1AF) for interactive elements, providing a sense of reassurance and clinical precision.
- Body and headline font: 'PT Sans', a humanist sans-serif, which will create a modern look.
- Use clean, professional icons related to health and medicine. Icons should complement the color palette.
- Responsive layout using Material UI components.
- Subtle transitions and loading animations for a smooth user experience.