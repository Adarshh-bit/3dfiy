// Mock service - in production, replace with actual API calls
export const processImageForAvatar = async (imageFile) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockAvatar = {
        id: `avatar_${Date.now()}`,
        name: 'My Avatar',
        modelUrl: '/models/default-avatar.glb', // This would be your actual 3D model URL
        rigged: true,
        measurements: {
          height: 175, // cm
          chest: 95,
          waist: 85,
          hips: 100
        },
        created: new Date().toISOString()
      };
      resolve(mockAvatar);
    }, 3000); // Simulate processing time
  });
};

export const processAvatar = async (imageFile, onProgress) => {
  const AVATURN_API_KEY = process.env.REACT_APP_AVATURN_API_KEY;

  // If no valid API key, use fallback immediately
  if (!AVATURN_API_KEY || AVATURN_API_KEY === 'your-api-key-here') {
    console.log('Using fallback avatar generation (no API key configured)');
    return new Promise((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        if (onProgress) onProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          resolve({
            id: `avatar_${Date.now()}`,
            modelUrl: '/models/default-avatar.glb',
            name: 'Generated Avatar',
            measurements: {
              height: 175,
              chest: 95,
              waist: 85,
              hips: 100
            }
          });
        }
      }, 500);
    });
  }

  const AVATURN_API_URL = 'https://api.avaturn.me/api/v1/avatars';

  return new Promise(async (resolve, reject) => {
    try {
      // Step 1: Upload image to Avaturn
      const formData = new FormData();
      formData.append('photo', imageFile);

      console.log('Uploading to Avaturn API...');

      const uploadResponse = await fetch(AVATURN_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${AVATURN_API_KEY}`,
        },
        body: formData,
      });

      if (!uploadResponse.ok) {
        const errorText = await uploadResponse.text();
        console.error('Avaturn upload failed:', uploadResponse.status, errorText);
        throw new Error(`Failed to upload image to Avaturn: ${uploadResponse.status}`);
      }

      const uploadData = await uploadResponse.json();
      console.log('Upload successful, avatar ID:', uploadData.id);
      const avatarId = uploadData.id;

      // Step 2: Poll for completion
      let progress = 10; // Start at 10% after upload
      let attempts = 0;
      const maxAttempts = 60; // 2 minutes max

      const pollInterval = setInterval(async () => {
        attempts++;
        try {
          console.log(`Polling attempt ${attempts}...`);

          const statusResponse = await fetch(`${AVATURN_API_URL}/${avatarId}`, {
            headers: {
              'Authorization': `Bearer ${AVATURN_API_KEY}`,
            },
          });

          if (statusResponse.ok) {
            const statusData = await statusResponse.json();
            console.log('Status:', statusData.status);

            progress = Math.min(progress + 5, 90);
            if (onProgress) onProgress(progress);

            if (statusData.status === 'completed' && statusData.model_url) {
              console.log('Avatar completed:', statusData.model_url);
              clearInterval(pollInterval);
              resolve({
                id: avatarId,
                modelUrl: statusData.model_url,
                name: 'Generated Avatar',
                measurements: statusData.measurements || {},
              });
            } else if (statusData.status === 'failed') {
              throw new Error('Avatar generation failed on Avaturn side');
            }
          } else {
            console.error('Status check failed:', statusResponse.status);
          }
        } catch (error) {
          console.error('Polling error:', error);
          clearInterval(pollInterval);
          reject(error);
        }

        // Timeout after max attempts
        if (attempts >= maxAttempts) {
          clearInterval(pollInterval);
          reject(new Error('Avatar generation timed out'));
        }
      }, 2000);

    } catch (error) {
      console.error('Avaturn API error, falling back to mock:', error);
      // Fallback to mock if API fails
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        if (onProgress) onProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          resolve({
            id: `avatar_${Date.now()}`,
            modelUrl: '/models/default-avatar.glb',
            name: 'Fallback Avatar',
            measurements: {
              height: 175,
              chest: 95,
              waist: 85,
              hips: 100
            }
          });
        }
      }, 300);
    }
  });
};

export const getAvatarPoses = () => {
  return [
    { id: 'standing', name: 'Standing', icon: '🧍' },
    { id: 'arms_up', name: 'Arms Up', icon: '🙆' },
    { id: 'walking', name: 'Walking', icon: '🚶' },
    { id: 'sitting', name: 'Sitting', icon: '🧎' }
  ];
};