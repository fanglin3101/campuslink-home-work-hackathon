import { collection, addDoc, getDocs, query, orderBy, Timestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../config/firebase';

export interface HousingListing {
  id?: string;
  title: string;
  description: string;
  type: 'sublet' | 'roommate' | 'dorm';
  price: string;
  location: string;
  university: string;
  availableFrom: string;
  availableTo: string;
  images: string[];
  amenities: string[];
  preferences: {
    lifestyle: string;
    smoking: boolean;
    pets: boolean;
  };
  userId: string;
  userEmail: string;
  userName: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export const uploadHousingImages = async (files: File[]): Promise<string[]> => {
  if (!files.length) return [];

  try {
    console.log('Starting image upload for', files.length, 'files');
    
    const uploadPromises = files.map(async (file, index) => {
      try {
        // Create unique filename
        const timestamp = Date.now();
        const randomId = Math.random().toString(36).substr(2, 9);
        const fileExtension = file.name.split('.').pop() || 'jpg';
        const fileName = `housing/${timestamp}_${index}_${randomId}.${fileExtension}`;
        
        console.log(`Uploading file ${index + 1}:`, fileName, 'Size:', file.size);
        
        // Create storage reference
        const storageRef = ref(storage, fileName);
        
        // Upload file
        const snapshot = await uploadBytes(storageRef, file);
        console.log(`File ${index + 1} uploaded successfully:`, snapshot.metadata.fullPath);
        
        // Get download URL
        const downloadURL = await getDownloadURL(snapshot.ref);
        console.log(`Download URL ${index + 1}:`, downloadURL);
        
        return downloadURL;
      } catch (error) {
        console.error(`Error uploading file ${index + 1}:`, error);
        throw new Error(`Failed to upload image ${index + 1}: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    });

    const imageUrls = await Promise.all(uploadPromises);
    console.log('All images uploaded successfully:', imageUrls);
    
    return imageUrls;
  } catch (error) {
    console.error('Error in uploadHousingImages:', error);
    throw new Error(`Image upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

export const createHousingListing = async (
  listingData: Omit<HousingListing, 'id' | 'createdAt' | 'updatedAt' | 'images'>,
  imageFiles: File[] = []
): Promise<string> => {
  try {
    console.log('Creating housing listing...');
    console.log('Listing data:', listingData);
    console.log('Image files count:', imageFiles.length);

    // Upload images first if any
    let imageUrls: string[] = [];
    if (imageFiles.length > 0) {
      console.log('Uploading images...');
      imageUrls = await uploadHousingImages(imageFiles);
      console.log('Images uploaded, URLs:', imageUrls);
    }

    // Create the listing document
    const docData = {
      ...listingData,
      images: imageUrls,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };

    console.log('Saving housing listing to Firestore:', docData);
    
    // Save to housing collection
    const housingDocRef = await addDoc(collection(db, 'housing'), docData);
    console.log('Housing listing created with ID:', housingDocRef.id);
    
    // Also save to posts collection for feed visibility
    const postData = {
      userId: listingData.userId,
      user: {
        id: listingData.userId,
        name: listingData.userName,
        email: listingData.userEmail,
        university: listingData.university || 'University',
        contactNumber: '',
        profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        isVerified: true,
        createdAt: new Date()
      },
      title: listingData.title,
      description: listingData.description,
      category: 'housing',
      price: parseInt(listingData.price) || null,
      location: listingData.location,
      contactInfo: listingData.userEmail,
      images: imageUrls,
      createdAt: Timestamp.now()
    };

    console.log('Saving to posts collection for feed:', postData);
    const postDocRef = await addDoc(collection(db, 'posts'), postData);
    console.log('Post created with ID:', postDocRef.id);
    
    // Ensure all operations are complete before returning
    console.log('Housing listing creation completed successfully');
    return housingDocRef.id;
  } catch (error) {
    console.error('Error creating housing listing:', error);
    throw new Error(`Failed to create housing listing: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

export const getHousingListings = async (): Promise<HousingListing[]> => {
  try {
    console.log('Fetching housing listings...');
    const q = query(collection(db, 'housing'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const listings = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as HousingListing));

    console.log('Fetched housing listings:', listings.length);
    return listings;
  } catch (error) {
    console.error('Error fetching housing listings:', error);
    return [];
  }
};

export const clearHousingCache = () => {
  console.log('Housing cache cleared');
};
