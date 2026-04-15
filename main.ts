//% color="#b5632e" icon="\uf108" weight=50
//% block="Screen Wall"
namespace screenWall {
    /**
     * Runs code when a sprite touches the edge of the screen
     * @param sprite the sprite to check
     * @param handler code to run when sprite touches screen edge
     */
    //% blockId=screen_wall_on_touches_edge
    //% block="on $sprite touches edge of screen"
    //% sprite.shadow=variables_get
    //% sprite.defl=mySprite
    //% weight=100
    export function onTouchesScreenEdge(sprite: Sprite, handler: () => void) {
        game.onUpdate(function () {
            if (sprite) {
                if (sprite.left < 1 || sprite.right > screen.width - 1 || sprite.top < 1 || sprite.bottom > screen.height - 1) {
                    handler()
                }
            }
        })
    }

    /**
     * Check if a sprite is touching the edge of the screen
     * @param sprite the sprite to check
     */
    //% blockId=screen_wall_is_touching_edge
    //% block="is $sprite touching edge of screen"
    //% sprite.shadow=variables_get
    //% sprite.defl=mySprite
    //% weight=90
    export function isTouchingScreenEdge(sprite: Sprite): boolean {
        if (!sprite) return false
        return sprite.left < 1 || sprite.right > screen.width - 1 || sprite.top < 1 || sprite.bottom > screen.height - 1
    }
}
