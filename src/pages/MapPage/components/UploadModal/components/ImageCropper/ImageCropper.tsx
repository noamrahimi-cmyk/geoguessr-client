// React
import { useCallback, useRef, useState } from 'react';

// react-image-crop
import ReactCrop, { Crop, PixelCrop, centerCrop, makeAspectCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

// MUI
import { Box, Button, CircularProgress, Slider, Stack, Tooltip, Typography } from '@mui/material';

// MUI Icons
import {
  CheckCircleOutline as ApproveIcon,
  Crop as CropIcon,
  Delete as DeleteIcon,
  RotateLeft as RotateLeftIcon,
  RotateRight as RotateRightIcon,
  ScreenRotation as RotateIcon,
} from '@mui/icons-material';

// Local Utils
import { getCroppedImg } from '../../utils/cropImage';

// Local Styles
import { ImageWrapper, LoadingOverlay } from './ImageCropper.style';

// Types
import { CropperMode, ImageCropperProps } from './ImageCropper.type';

export const ImageCropper = ({ imageSrc, isLoading, onApprove, onDelete }: ImageCropperProps) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [mode, setMode] = useState<CropperMode>('view');
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [rotation, setRotation] = useState(0);

  const onImageLoad = useCallback((e: React.SyntheticEvent<HTMLImageElement>) => {
    const { width, height } = e.currentTarget;
    setCrop(
      centerCrop(
        makeAspectCrop({ unit: '%', width: 80 }, width / height, width, height),
        width,
        height,
      ),
    );
  }, []);

  const handleApproveCrop = async () => {
    if (!imgRef.current || !completedCrop) return;
    const blob = await getCroppedImg(imgRef.current, completedCrop, 0);
    onApprove(blob);
    setMode('view');
  };

  const handleApplyRotation = async () => {
    if (!imgRef.current) return;
    const { width, height } = imgRef.current;
    const fullCrop: PixelCrop = { unit: 'px', x: 0, y: 0, width, height };
    const blob = await getCroppedImg(imgRef.current, fullCrop, rotation);
    onApprove(blob);
    setMode('view');
    setRotation(0);
  };

  return (
    <Stack gap={1.5}>
      <ImageWrapper>
        {mode === 'crop' ? (
          <ReactCrop
            crop={crop}
            onChange={(c) => setCrop(c)}
            onComplete={(c) => setCompletedCrop(c)}
            minWidth={20}
            minHeight={20}
          >
            <img
              ref={imgRef}
              src={imageSrc}
              alt="Crop preview"
              crossOrigin="anonymous"
              onLoad={onImageLoad}
              style={{ maxHeight: 320, maxWidth: '100%', display: 'block' }}
            />
          </ReactCrop>
        ) : (
          <img
            ref={imgRef}
            src={imageSrc}
            alt="Upload preview"
            crossOrigin="anonymous"
            style={{
              maxHeight: 320,
              maxWidth: '100%',
              display: 'block',
              transform: mode === 'rotate' ? `rotate(${rotation}deg)` : 'none',
              transition: 'transform 0.15s ease',
            }}
          />
        )}

        {isLoading && (
          <LoadingOverlay>
            <CircularProgress sx={{ color: 'white' }} size={36} />
            <Typography variant="body2" color="white">
              Uploading…
            </Typography>
          </LoadingOverlay>
        )}
      </ImageWrapper>

      {/* View mode */}
      {mode === 'view' && (
        <Stack direction="row" gap={1}>
          <Button variant="outlined" size="small" startIcon={<CropIcon />} onClick={() => setMode('crop')} disabled={isLoading}>
            Crop
          </Button>
          <Button variant="outlined" size="small" startIcon={<RotateIcon />} onClick={() => setMode('rotate')} disabled={isLoading}>
            Rotate
          </Button>
          <Box flex={1} />
          <Tooltip title="Remove image">
            <span>
              <Button variant="outlined" color="error" size="small" startIcon={<DeleteIcon />} onClick={onDelete} disabled={isLoading}>
                Delete
              </Button>
            </span>
          </Tooltip>
        </Stack>
      )}

      {/* Crop mode */}
      {mode === 'crop' && (
        <Stack direction="row" gap={1}>
          <Button variant="contained" size="small" startIcon={<ApproveIcon />} onClick={handleApproveCrop} disabled={isLoading || !completedCrop}>
            Apply Crop
          </Button>
          <Button variant="outlined" size="small" onClick={() => setMode('view')} disabled={isLoading}>
            Cancel
          </Button>
        </Stack>
      )}

      {/* Rotate mode */}
      {mode === 'rotate' && (
        <Stack gap={1}>
          <Stack direction="row" alignItems="center" gap={1}>
            <Tooltip title="−90°">
              <span>
                <Button size="small" variant="outlined" onClick={() => setRotation((r) => (r - 90 + 360) % 360)} sx={{ minWidth: 34, px: 0.5 }}>
                  <RotateLeftIcon fontSize="small" />
                </Button>
              </span>
            </Tooltip>
            <Box flex={1}>
              <Slider value={rotation} min={0} max={360} step={1} size="small" onChange={(_, v) => setRotation(v as number)} valueLabelDisplay="auto" valueLabelFormat={(v) => `${v}°`} />
            </Box>
            <Tooltip title="+90°">
              <span>
                <Button size="small" variant="outlined" onClick={() => setRotation((r) => (r + 90) % 360)} sx={{ minWidth: 34, px: 0.5 }}>
                  <RotateRightIcon fontSize="small" />
                </Button>
              </span>
            </Tooltip>
          </Stack>
          <Stack direction="row" gap={1}>
            <Button variant="contained" size="small" startIcon={<ApproveIcon />} onClick={handleApplyRotation} disabled={isLoading}>
              Apply Rotation
            </Button>
            <Button variant="outlined" size="small" onClick={() => { setMode('view'); setRotation(0); }} disabled={isLoading}>
              Cancel
            </Button>
          </Stack>
        </Stack>
      )}
    </Stack>
  );
};
