import multer from 'multer';
export const uploadSingleFile = multer({ storage: multer.memoryStorage() }).single('file');
