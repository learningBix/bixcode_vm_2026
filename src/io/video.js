const StageLayering = require('../engine/stage-layering');

class Video {
    constructor(runtime) {
        this.runtime = runtime;
        this.provider = null;
        this._skinId = -1;
        this._drawable = -1;
        this._ghost = 0;
        this._forceTransparentPreview = false;
        this._mirror = true; // Default to mirrored video
        this._videoElement = document.createElement('video');
        this._ipWebcamUrl = null;
        this._frameCacheTimeout = 16;
        this._renderPreviewFrame = null;
        this._renderPreviewTimeout = null;
    }

    static get FORMAT_IMAGE_DATA() {
        return 'image-data';
    }

    static get FORMAT_CANVAS() {
        return 'canvas';
    }

    static get DIMENSIONS() {
        return [480, 360];
    }

    static get ORDER() {
        return 1;
    }

    setProvider(provider) {
        this.provider = provider;
    }

    enableVideo() {
        if (!this.provider) return null;
        return this.provider.enableVideo().then(() => this._setupPreview());
    }

    disableVideo() {
        this._disablePreview();
        if (this.provider) {
            this.provider.disableVideo();
        }
        if (this._videoElement) {
            this._videoElement.pause();
            this._videoElement.src = '';
        }
    }

    enableIPWebcam(url) {
        this.disableVideo(); // Clear any existing video source
        this._ipWebcamUrl = url;
        
        // Create video element if it doesn't exist
        if (!this._videoElement) {
            this._videoElement = document.createElement('video');
            this._videoElement.autoplay = true;
            this._videoElement.playsInline = true;
        }

        this._videoElement.src = url;
        this._videoElement.crossOrigin = 'anonymous'; // Important for CORS
        
        this._videoElement.play().catch(error => {
            console.error('Error starting IP Webcam:', error);
        });
        
        this._setupPreview();
    }

    getFrame({
        dimensions = Video.DIMENSIONS,
        mirror = this.mirror,
        format = Video.FORMAT_IMAGE_DATA,
        cacheTimeout = this._frameCacheTimeout
    }) {
        // If using IP webcam, capture from the video element
        if (this._ipWebcamUrl && this._videoElement && this._videoElement.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
            const canvas = document.createElement('canvas');
            canvas.width = dimensions[0];
            canvas.height = dimensions[1];
            const ctx = canvas.getContext('2d');
            
            // Mirror if needed
            if (mirror) {
                ctx.translate(canvas.width, 0);
                ctx.scale(-1, 1);
            }
            
            ctx.drawImage(this._videoElement, 0, 0, canvas.width, canvas.height);
            
            if (format === Video.FORMAT_CANVAS) {
                return canvas;
            } else {
                return ctx.getImageData(0, 0, canvas.width, canvas.height);
            }
        }
        
        // Otherwise use the provider if available
        if (this.provider) {
            return this.provider.getFrame({dimensions, mirror, format, cacheTimeout});
        }
        
        return null;
    }

    setPreviewGhost(ghost) {
        this._ghost = ghost;
        if (this._drawable !== -1) {
            this.runtime.renderer.updateDrawableEffect(
                this._drawable,
                'ghost',
                this._forceTransparentPreview ? 100 : ghost
            );
        }
    }

    _disablePreview() {
        if (this._skinId !== -1) {
            this.runtime.renderer.updateBitmapSkin(this._skinId, new ImageData(...Video.DIMENSIONS), 1);
            this.runtime.renderer.updateDrawableVisible(this._drawable, false);
        }
        this._renderPreviewFrame = null;
    }

    _setupPreview() {
        const {renderer} = this.runtime;
        if (!renderer) return;

        if (this._skinId === -1 && this._drawable === -1) {
            this._skinId = renderer.createBitmapSkin(new ImageData(...Video.DIMENSIONS), 1);
            this._drawable = renderer.createDrawable(StageLayering.VIDEO_LAYER);
            renderer.updateDrawableSkinId(this._drawable, this._skinId);
        }

        if (!this._renderPreviewFrame) {
            renderer.updateDrawableEffect(this._drawable, 'ghost', this._forceTransparentPreview ? 100 : this._ghost);
            renderer.updateDrawableVisible(this._drawable, true);

            this._renderPreviewFrame = () => {
                clearTimeout(this._renderPreviewTimeout);
                if (!this._renderPreviewFrame) return;

                this._renderPreviewTimeout = setTimeout(this._renderPreviewFrame, this.runtime.currentStepTime);

                const imageData = this.getFrame({
                    format: Video.FORMAT_IMAGE_DATA,
                    cacheTimeout: this.runtime.currentStepTime
                });

                if (!imageData) {
                    renderer.updateBitmapSkin(this._skinId, new ImageData(...Video.DIMENSIONS), 1);
                    return;
                }

                renderer.updateBitmapSkin(this._skinId, imageData, 1);
                this.runtime.requestRedraw();
            };

            this._renderPreviewFrame();
        }
    }

    get videoReady() {
        if (this.provider) return this.provider.videoReady;
        if (this._ipWebcamUrl) return this._videoElement && this._videoElement.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA;
        return false;
    }

    postData({forceTransparentPreview}) {
        this._forceTransparentPreview = forceTransparentPreview;
        this.setPreviewGhost(this._ghost);
    }

    get mirror() {
        return this._mirror;
    }

    set mirror(value) {
        this._mirror = value;
    }
}

module.exports = Video;