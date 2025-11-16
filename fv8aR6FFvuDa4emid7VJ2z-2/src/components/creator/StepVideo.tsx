import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Video, Play, Clock } from 'lucide-react';
import { ReelData } from '../sections/ReelCreator';
import { toast } from 'sonner';

interface StepVideoProps {
  data: Partial<ReelData>;
  onUpdate: (data: Partial<ReelData>) => void;
  onNext: () => void;
  onBack: () => void;
}

interface PexelsVideo {
  id: number;
  image: string;
  duration: number;
  video_files: Array<{
    id: number;
    quality: string;
    link: string;
    width: number;
    height: number;
  }>;
  video_pictures: Array<{
    id: number;
    picture: string;
  }>;
}

const PEXELS_API_KEY = 'mZpDMzSY6KgqbNX49f0UJi1gt8wG2bZygM78SnGDTTXgs3IITE2hLrbU';

export default function StepVideo({ data, onUpdate, onNext, onBack }: StepVideoProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [videos, setVideos] = useState<PexelsVideo[]>([]);
  const [selectedVideos, setSelectedVideos] = useState<any[]>(data.videos || []);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState<number | null>(null);

  useEffect(() => {
    // Load default videos on mount
    searchVideos('dating couple romantic');
  }, []);

  const searchVideos = async (query: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(
        `https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=12&orientation=portrait`,
        {
          headers: {
            Authorization: PEXELS_API_KEY
          }
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch videos');
      }

      const result = await response.json();
      setVideos(result.videos || []);
      toast.success(`Found ${result.videos?.length || 0} videos`);
    } catch (error) {
      console.error('Error fetching videos:', error);
      toast.error('Failed to fetch videos from Pexels');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      searchVideos(searchQuery);
    }
  };

  const toggleVideoSelection = (video: PexelsVideo) => {
    const verticalFile = video.video_files.find(
      file => file.width < file.height && file.quality === 'hd'
    ) || video.video_files.find(file => file.width < file.height);

    if (!verticalFile) {
      toast.error('No vertical (9:16) video file available');
      return;
    }

    const videoData = {
      id: video.id,
      url: verticalFile.link,
      thumbnail: video.video_pictures[0]?.picture || video.image,
      duration: video.duration
    };

    const isSelected = selectedVideos.some(v => v.id === video.id);
    
    if (isSelected) {
      setSelectedVideos(selectedVideos.filter(v => v.id !== video.id));
    } else {
      if (selectedVideos.length >= 5) {
        toast.error('Maximum 5 videos allowed');
        return;
      }
      setSelectedVideos([...selectedVideos, videoData]);
      toast.success('Video added to reel');
    }
  };

  const handleNext = () => {
    if (selectedVideos.length === 0) {
      toast.error('Please select at least one video');
      return;
    }

    onUpdate({ videos: selectedVideos });
    onNext();
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold mb-2">Select Video Footage</h3>
        <p className="text-muted-foreground">
          Search and select up to 5 vertical videos from Pexels (9:16 format for Instagram/TikTok)
        </p>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for videos (e.g., 'romantic date', 'happy couple', 'coffee shop')..."
            className="pl-10"
          />
        </div>
        <Button type="submit" disabled={isLoading} className="bg-brand-gradient">
          {isLoading ? 'Searching...' : 'Search'}
        </Button>
      </form>

      {/* Selected Videos Count */}
      {selectedVideos.length > 0 && (
        <Card className="p-4 glass-effect border-brand-purple">
          <p className="text-sm">
            <span className="text-brand-purple font-semibold">{selectedVideos.length}</span> video{selectedVideos.length !== 1 ? 's' : ''} selected
            <span className="text-muted-foreground ml-2">
              (Total duration: {selectedVideos.reduce((sum, v) => sum + v.duration, 0).toFixed(1)}s)
            </span>
          </p>
        </Card>
      )}

      {/* Video Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="spinner"></div>
          <span className="ml-3 text-muted-foreground">Loading videos...</span>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {videos.map((video) => {
            const isSelected = selectedVideos.some(v => v.id === video.id);
            const thumbnail = video.video_pictures[0]?.picture || video.image;

            return (
              <Card
                key={video.id}
                className={`overflow-hidden cursor-pointer transition-all hover:scale-105 ${
                  isSelected ? 'ring-2 ring-brand-purple' : ''
                }`}
                onClick={() => toggleVideoSelection(video)}
              >
                <div className="relative aspect-[9/16] bg-black/50">
                  <img
                    src={thumbnail}
                    alt="Video thumbnail"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Play Icon */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                      <Play className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/70 px-2 py-1 rounded text-xs">
                    <Clock className="w-3 h-3" />
                    <span>{video.duration}s</span>
                  </div>

                  {/* Selection Indicator */}
                  {isSelected && (
                    <div className="absolute top-2 right-2 bg-brand-purple rounded-full p-1">
                      <Video className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {videos.length === 0 && !isLoading && (
        <div className="text-center py-20 text-muted-foreground">
          <Video className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p>Search for videos to get started</p>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={onBack} className="border-white/20">
          Back
        </Button>
        <Button
          size="lg"
          onClick={handleNext}
          disabled={selectedVideos.length === 0}
          className="bg-brand-gradient hover:opacity-90 text-white"
        >
          Continue to Caption
        </Button>
      </div>
    </div>
  );
}
