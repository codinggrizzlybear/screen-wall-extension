//% color="#b5632e" icon="\uf108" weight=50
//% block="Screen Wall"
namespace screenWall {
    export enum ScreenEdge {
        //% block="any"
        Any,
        //% block="left"
        Left,
        //% block="right"
        Right,
        //% block="top"
        Top,
        //% block="bottom"
        Bottom
    }

    function isTouchingEdge(sprite: Sprite, edge: ScreenEdge): boolean {
        switch (edge) {
            case ScreenEdge.Left:
                return sprite.left < 1
            case ScreenEdge.Right:
                return sprite.right > screen.width - 1
            case ScreenEdge.Top:
                return sprite.top < 1
            case ScreenEdge.Bottom:
                return sprite.bottom > screen.height - 1
            default:
                return sprite.left < 1 || sprite.right > screen.width - 1 || sprite.top < 1 || sprite.bottom > screen.height - 1
        }
    }

    /**
     * Runs code when a sprite touches the edge of the screen
     * @param sprite the sprite to check
     * @param edge which edge to detect
     * @param handler code to run when sprite touches screen edge
     */
    //% blockId=screen_wall_on_touches_edge
    //% block="on $sprite touches $edge edge of screen"
    //% sprite.shadow=variables_get
    //% sprite.defl=mySprite
    //% edge.defl=ScreenEdge.Any
    //% handlerStatement
    //% weight=100
    export function onTouchesScreenEdge(sprite: Sprite, edge: ScreenEdge, handler: () => void) {
        let wasTouching = false
        game.onUpdate(function () {
            if (sprite) {
                const touching = isTouchingEdge(sprite, edge)
                if (touching && !wasTouching) {
                    handler()
                }
                wasTouching = touching
            }
        })
    }

    /**
     * Check if a sprite is touching the edge of the screen
     * @param sprite the sprite to check
     * @param edge which edge to detect
     */
    //% blockId=screen_wall_is_touching_edge
    //% block="is $sprite touching $edge edge of screen"
    //% sprite.shadow=variables_get
    //% sprite.defl=mySprite
    //% edge.defl=ScreenEdge.Any
    //% weight=90
    export function isTouchingScreenEdge(sprite: Sprite, edge: ScreenEdge): boolean {
        if (!sprite) return false
        return isTouchingEdge(sprite, edge)
    }
}
