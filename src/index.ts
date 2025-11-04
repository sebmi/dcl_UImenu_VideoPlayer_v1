import {} from '@dcl/sdk/math'
// ----- in index.ts -----
import { engine, Entity, MeshRenderer, Transform, VideoPlayer, Material, UiCanvasInformation } from '@dcl/sdk/ecs'
import { setupUi } from './ui'
import { uiMenu } from './ui'
import { ReactEcsRenderer } from '@dcl/sdk/react-ecs'
// 1. Create the screen entity
export const videoScreen = engine.addEntity()
MeshRenderer.setPlane(videoScreen)
Transform.create(videoScreen, { position: { x: 8, y: 1.5, z: 8 }})

// 2. Create the VideoPlayer component
VideoPlayer.create(videoScreen, {
  src: 'https://0xantela.github.io/AH_LiveSet_Extrait10mn/playlist.m3u8',
  playing: true,
})

// 3. Create the VideoTexture & Material
const videoTexture = Material.Texture.Video({ videoPlayerEntity: videoScreen })
Material.setBasicMaterial(videoScreen, { texture: videoTexture })

// 4. Set up the UI
setupUi()
export function main() {
    //responsive ui
    let canvas = UiCanvasInformation.get(engine.RootEntity)
	console.log("CANVAS DIMENSIONS: ", canvas.width, canvas.height)

    ReactEcsRenderer.setUiRenderer(uiMenu)
}
