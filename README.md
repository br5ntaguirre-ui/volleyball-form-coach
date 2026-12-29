# Volleyball form coach

Film one rep. The app draws your skeleton, compares your angles with elite players, and ends with three things to fix and a motto for each.

**Open the app:** https://br5ntaguirre-ui.github.io/volleyball-form-coach/

It is free, needs no account, and runs on your own device. Your video is never uploaded.

## Install it

- **iPhone:** open the link in Safari, tap Share, then **Add to Home Screen**.
- **Windows or Mac:** open the link in Chrome or Edge and press **Install as an app**. It then starts from the Start menu or dock like any other app.
- **Android:** open the link in Chrome and press **Install as an app**.

The first analysis downloads about 22 MB. After that the app also works offline.

## Analyze a clip

1. Pick the skill: spike, jump serve, float serve, set, serve receive, dig or block.
2. Choose a video of one rep.
3. Slide to the moment of contact, then tap yourself if the circle is on someone else.
4. Press **Analyze my form**. Scroll down and press **Start** for your three things.

Best clips: filmed from the side, phone still, slow motion, whole body in frame from the first step to the landing.

## What to expect

- Angles come from one camera, so expect about 8 degrees of error, and more from the front or when players cross.
- It does not give a score or a level. In tests, a score could not tell amateur, college and Olympic spikes apart.
- Your past attempts are saved only in the browser you used.

## Sources

- Body tracking: [MediaPipe Pose Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker) by Google, Apache License 2.0. Its files are in `vendor/`.
- Pro positions (`pros.json`): body coordinates only, from national-team matches in the [Volleyball Dataset](https://github.com/mostafa-saad/deep-activity-rec) by Ibrahim and others. The dataset does not state a license.
- Coaching cues, videos and form studies: linked and credited inside the app.
