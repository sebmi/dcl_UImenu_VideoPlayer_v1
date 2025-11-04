import ReactEcs, { UiEntity } from "@dcl/sdk/react-ecs"
// ----- in ui.tsx -----

import { VideoPlayer } from '@dcl/sdk/ecs'
import { videoScreen } from '.' // Import the screen entity


// Define your video sources
const videoList = {
  video1: 'https://sebmi.github.io/videoplayer_video1/playlist.m3u8',
  video2: 'https://sebmi.github.io/videoplayer_video2/playlist.m3u8',
  video3: 'https://sebmi.github.io/videoplayer_video3/playlist.m3u8'
}

// Function to change the video
function changeVideo(newSrc: string) {
  const player = VideoPlayer.getMutable(videoScreen)
  player.src = newSrc
  player.playing = true 
}

let menuVisible = false

export const uiMenu = () => (
  // parent
  <UiEntity>

    {/* Bouton principal */}
    <UiEntity
      uiTransform={{
        position: { top: '1000px', left: '1660px' },
        width: 220,
        height: 50,
        alignItems: 'center',
        justifyContent: 'center'
      }}
      uiBackground={{ color: { r: 0, g: 0, b: 0, a: 0.8 } }}
      uiText={{
        value: "MENU VIDEOS",
        fontSize: 20,
        color: { r: 1, g: 1, b: 1, a: 1 },
        textAlign: 'middle-center'
      }}
      onMouseDown={() => (menuVisible = !menuVisible)}
    />

    {/* Les 3 boutons apparaissent seulement si menuVisible = true */}
    {menuVisible && (
      <UiEntity
        uiTransform={{
          flexDirection: 'column',
          position: { top: '890px', left: '1215px' },
          width: 220,
          height: 'auto',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >

        {/* Bouton 1 */}
        <UiEntity
          uiTransform={{
            width: 220,
            height: 50,
            margin: { bottom: 5 },
            alignItems: 'center',
            justifyContent: 'center'
          }}
          uiBackground={{ color: { r: 0.1, g: 0.6, b: 0.8, a: 1 } }}
          uiText={{
            value: "Video 1",
            fontSize: 18, // ✅ Taille du texte modifiable ici
            color: { r: 1, g: 1, b: 1, a: 1 },
            textAlign: 'middle-center'
          }}
          onMouseDown={() => changeVideo(videoList.video1)}
        />

        {/* Bouton 2 */}
        <UiEntity
          uiTransform={{
            width: 220,
            height: 50,
            margin: { bottom: 5 },
            alignItems: 'center',
            justifyContent: 'center'
          }}
          uiBackground={{ color: { r: 0.1, g: 0.6, b: 0.8, a: 1 } }}
          uiText={{
            value: "Video 2",
            fontSize: 18,
            color: { r: 1, g: 1, b: 1, a: 1 },
            textAlign: 'middle-center'
          }}
          onMouseDown={() => changeVideo(videoList.video2)}
        />

        {/* Bouton 3 */}
        <UiEntity
          uiTransform={{
            width: 220,
            height: 50,
            margin: { bottom: 5 },
            alignItems: 'center',
            justifyContent: 'center'
          }}
          uiBackground={{ color: { r: 0.1, g: 0.6, b: 0.8, a: 1 } }}
          uiText={{
            value: "Video 3",
            fontSize: 18,
            color: { r: 1, g: 1, b: 1, a: 1 },
            textAlign: 'middle-center'
          }}
          onMouseDown={() => changeVideo(videoList.video3)}
        />

      </UiEntity>
    )}
  </UiEntity>
)

export function setupUi() {}
