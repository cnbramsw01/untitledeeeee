namespace SpriteKind {
    export const ball = SpriteKind.create()
    export const OLine = SpriteKind.create()
    export const DLine = SpriteKind.create()
    export const S = SpriteKind.create()
    export const Starter = SpriteKind.create()
}
function makeOffence () {
    QB = sprites.create(img`
        . . . . . . e 2 2 2 2 2 . . . . 
        . . . . . e 2 2 d 2 2 2 2 . . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . c c f f e 2 2 2 2 2 e . . 
        . . . c b f f f f e 2 2 e e . . 
        . . . c d f f f b 2 e f e e e . 
        . . . c b 1 1 1 1 2 f d 2 2 e e 
        . . . . . c c c e e f d 2 2 e e 
        . . . . . . c e e 2 2 e d 1 1 b 
        . . . . . . . e 2 2 2 2 e f f . 
        . . . . d d f f 2 2 d d f f . . 
        . . . . d d f f e e d d f f . . 
        . . . . . . . . . f f f f . . . 
        . . . . . . . . f f f e e e . . 
        . . . . . . . f f f e e e e . . 
        `, SpriteKind.Starter)
    scene.cameraFollowSprite(QB)
    tiles.placeOnTile(QB, tiles.getTileLocation(lineOfScrimmageY + 3, lineOfScrimmageX))
    controller.moveSprite(QB, 100, 100)
    WR1 = sprites.create(img`
        . . . . . . e 2 2 2 2 2 . . . . 
        . . . . . e 2 2 3 2 2 2 2 . . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . c c f f e 2 2 2 2 2 e . . 
        . . . c b f f f f e 2 2 e e . . 
        . . . c d f f f b 2 e f e e e . 
        . . . c b 1 1 1 1 2 f d 2 2 e e 
        . . . . . c c c e e f d 2 2 e e 
        . . . . . . c e e 2 2 e d 1 1 b 
        . . . . . . . e 2 2 2 2 e f f . 
        . . . . d d f f 2 2 d d f f . . 
        . . . . d d f f e e d d f f . . 
        . . . . . . . . . f f f f . . . 
        . . . . . . . . f f f e e e . . 
        . . . . . . . f f f e e e e . . 
        `, SpriteKind.Player)
    WR2 = sprites.create(img`
        . . . . . . e 2 2 2 2 2 . . . . 
        . . . . . e 2 2 3 2 2 2 2 . . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . c c f f e 2 2 2 2 2 e . . 
        . . . c b f f f f e 2 2 e e . . 
        . . . c d f f f b 2 e f e e e . 
        . . . c b 1 1 1 1 2 f d 2 2 e e 
        . . . . . c c c e e f d 2 2 e e 
        . . . . . . c e e 2 2 e d 1 1 b 
        . . . . . . . e 2 2 2 2 e f f . 
        . . . . d d f f 2 2 d d f f . . 
        . . . . d d f f e e d d f f . . 
        . . . . . . . . . f f f f . . . 
        . . . . . . . . f f f e e e . . 
        . . . . . . . f f f e e e e . . 
        `, SpriteKind.Player)
    WR3 = sprites.create(img`
        . . . . . . e 2 2 2 2 2 . . . . 
        . . . . . e 2 2 3 2 2 2 2 . . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . c c f f e 2 2 2 2 2 e . . 
        . . . c b f f f f e 2 2 e e . . 
        . . . c d f f f b 2 e f e e e . 
        . . . c b 1 1 1 1 2 f d 2 2 e e 
        . . . . . c c c e e f d 2 2 e e 
        . . . . . . c e e 2 2 e d 1 1 b 
        . . . . . . . e 2 2 2 2 e f f . 
        . . . . d d f f 2 2 d d f f . . 
        . . . . d d f f e e d d f f . . 
        . . . . . . . . . f f f f . . . 
        . . . . . . . . f f f e e e . . 
        . . . . . . . f f f e e e e . . 
        `, SpriteKind.Player)
    RB = sprites.create(img`
        . . . . . . e 2 2 2 2 2 . . . . 
        . . . . . e 2 2 3 2 2 2 2 . . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . c c f f e 2 2 2 2 2 e . . 
        . . . c b f f f f e 2 2 e e . . 
        . . . c d f f f b 2 e f e e e . 
        . . . c b 1 1 1 1 2 f d 2 2 e e 
        . . . . . c c c e e f d 2 2 e e 
        . . . . . . c e e 2 2 e d 1 1 b 
        . . . . . . . e 2 2 2 2 e f f . 
        . . . . d d f f 2 2 d d f f . . 
        . . . . d d f f e e d d f f . . 
        . . . . . . . . . f f f f . . . 
        . . . . . . . . f f f e e e . . 
        . . . . . . . f f f e e e e . . 
        `, SpriteKind.Player)
    C = sprites.create(img`
        . . . . . . e 2 2 2 2 2 . . . . 
        . . . . . e 2 2 3 2 2 2 2 . . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . c c f f e 2 2 2 2 2 e . . 
        . . . c b f f f f e 2 2 e e . . 
        . . . c d f f f b 2 e f e e e . 
        . . . c b 1 1 1 1 2 f d 2 2 e e 
        . . . . . c c c e e f d 2 2 e e 
        . . . . . . c e e 2 2 e d 1 1 b 
        . . . . . . . e 2 2 2 2 e f f . 
        . . . . d d f f 2 2 d d f f . . 
        . . . . d d f f e e d d f f . . 
        . . . . . . . . . f f f f . . . 
        . . . . . . . . f f f e e e . . 
        . . . . . . . f f f e e e e . . 
        `, SpriteKind.OLine)
    RG = sprites.create(img`
        . . . . . . e 2 2 2 2 2 . . . . 
        . . . . . e 2 2 3 2 2 2 2 . . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . c c f f e 2 2 2 2 2 e . . 
        . . . c b f f f f e 2 2 e e . . 
        . . . c d f f f b 2 e f e e e . 
        . . . c b 1 1 1 1 2 f d 2 2 e e 
        . . . . . c c c e e f d 2 2 e e 
        . . . . . . c e e 2 2 e d 1 1 b 
        . . . . . . . e 2 2 2 2 e f f . 
        . . . . d d f f 2 2 d d f f . . 
        . . . . d d f f e e d d f f . . 
        . . . . . . . . . f f f f . . . 
        . . . . . . . . f f f e e e . . 
        . . . . . . . f f f e e e e . . 
        `, SpriteKind.OLine)
    LG = sprites.create(img`
        . . . . . . e 2 2 2 2 2 . . . . 
        . . . . . e 2 2 3 2 2 2 2 . . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . c c f f e 2 2 2 2 2 e . . 
        . . . c b f f f f e 2 2 e e . . 
        . . . c d f f f b 2 e f e e e . 
        . . . c b 1 1 1 1 2 f d 2 2 e e 
        . . . . . c c c e e f d 2 2 e e 
        . . . . . . c e e 2 2 e d 1 1 b 
        . . . . . . . e 2 2 2 2 e f f . 
        . . . . d d f f 2 2 d d f f . . 
        . . . . d d f f e e d d f f . . 
        . . . . . . . . . f f f f . . . 
        . . . . . . . . f f f e e e . . 
        . . . . . . . f f f e e e e . . 
        `, SpriteKind.OLine)
    RT = sprites.create(img`
        . . . . . . e 2 2 2 2 2 . . . . 
        . . . . . e 2 2 3 2 2 2 2 . . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . c c f f e 2 2 2 2 2 e . . 
        . . . c b f f f f e 2 2 e e . . 
        . . . c d f f f b 2 e f e e e . 
        . . . c b 1 1 1 1 2 f d 2 2 e e 
        . . . . . c c c e e f d 2 2 e e 
        . . . . . . c e e 2 2 e d 1 1 b 
        . . . . . . . e 2 2 2 2 e f f . 
        . . . . d d f f 2 2 d d f f . . 
        . . . . d d f f e e d d f f . . 
        . . . . . . . . . f f f f . . . 
        . . . . . . . . f f f e e e . . 
        . . . . . . . f f f e e e e . . 
        `, SpriteKind.OLine)
    LT = sprites.create(img`
        . . . . . . e 2 2 2 2 2 . . . . 
        . . . . . e 2 2 3 2 2 2 2 . . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . c c f f e 2 2 2 2 2 e . . 
        . . . c b f f f f e 2 2 e e . . 
        . . . c d f f f b 2 e f e e e . 
        . . . c b 1 1 1 1 2 f d 2 2 e e 
        . . . . . c c c e e f d 2 2 e e 
        . . . . . . c e e 2 2 e d 1 1 b 
        . . . . . . . e 2 2 2 2 e f f . 
        . . . . d d f f 2 2 d d f f . . 
        . . . . d d f f e e d d f f . . 
        . . . . . . . . . f f f f . . . 
        . . . . . . . . f f f e e e . . 
        . . . . . . . f f f e e e e . . 
        `, SpriteKind.OLine)
    TE = sprites.create(img`
        . . . . . . e 2 2 2 2 2 . . . . 
        . . . . . e 2 2 3 2 2 2 2 . . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . . . e 2 2 2 2 2 2 2 e . . 
        . . . c c f f e 2 2 2 2 2 e . . 
        . . . c b f f f f e 2 2 e e . . 
        . . . c d f f f b 2 e f e e e . 
        . . . c b 1 1 1 1 2 f d 2 2 e e 
        . . . . . c c c e e f d 2 2 e e 
        . . . . . . c e e 2 2 e d 1 1 b 
        . . . . . . . e 2 2 2 2 e f f . 
        . . . . d d f f 2 2 d d f f . . 
        . . . . d d f f e e d d f f . . 
        . . . . . . . . . f f f f . . . 
        . . . . . . . . f f f e e e . . 
        . . . . . . . f f f e e e e . . 
        `, SpriteKind.OLine)
    WR1.sayText("WR1")
    WR2.sayText("WR2")
    WR3.sayText("WR3")
    TE.sayText("TE")
    RB.sayText("RB")
    tiles.placeOnTile(RB, tiles.getTileLocation(lineOfScrimmageY + 6, 13))
    tiles.placeOnTile(WR1, tiles.getTileLocation(lineOfScrimmageY, randint(0, 9)))
    tiles.placeOnTile(WR2, tiles.getTileLocation(lineOfScrimmageY, randint(17, 24)))
    tiles.placeOnTile(WR3, tiles.getTileLocation(lineOfScrimmageY, randint(1, 24)))
    tiles.placeOnTile(C, tiles.getTileLocation(lineOfScrimmageY, lineOfScrimmageX))
    tiles.placeOnTile(RG, tiles.getTileLocation(lineOfScrimmageY, lineOfScrimmageX - 1))
    tiles.placeOnTile(LG, tiles.getTileLocation(lineOfScrimmageY, lineOfScrimmageX + 1))
    tiles.placeOnTile(RT, tiles.getTileLocation(lineOfScrimmageY, lineOfScrimmageX - 2))
    tiles.placeOnTile(LT, tiles.getTileLocation(lineOfScrimmageY, lineOfScrimmageX))
    tiles.placeOnTile(TE, tiles.getTileLocation(lineOfScrimmageY, randint(5, 19)))
}
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    lineOfScrimmageX = Football.x
    lineOfScrimmageY = Football.y
    makeOffence()
    makeDefence()
})
sprites.onOverlap(SpriteKind.OLine, SpriteKind.DLine, function (sprite, otherSprite) {
    otherSprite.vy = 1
    otherSprite.vx = 1
})
sprites.onOverlap(SpriteKind.ball, SpriteKind.DLine, function (sprite, otherSprite) {
    if (PASSING == (false && 1 == 1)) {
        game.showLongText("Tackled", DialogLayout.Bottom)
        sprites.destroyAllSpritesOfKind(SpriteKind.DLine)
        sprites.destroyAllSpritesOfKind(SpriteKind.OLine)
        sprites.destroyAllSpritesOfKind(SpriteKind.Player)
        sprites.destroyAllSpritesOfKind(SpriteKind.Starter)
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    pass = game.askForString("who would you like to pass to? WR1 WR2 WR3 RB TE ")
    PASSING = true
    d_line1.follow(Football, 20)
    d_line2.follow(Football, 20)
    d_line3.follow(Football, 20)
    d_line4.follow(Football, 20)
    d_line5.follow(Football, 20)
    DB1.follow(Football, 100)
    DB2.follow(Football, 80)
    DB3.follow(Football, 66)
    DS.follow(Football, 96)
    MLB1.follow(Football, 70)
    MLB2.follow(Football, 65)
    if (pass == "WR1") {
        Football.follow(WR1, 1000)
        controller.moveSprite(WR1, 100, 50)
        scene.cameraFollowSprite(WR1)
    } else if (pass == "WR2") {
        Football.follow(WR2, 1000)
        controller.moveSprite(WR2, 75, 50)
        scene.cameraFollowSprite(WR2)
    } else if (pass == "WR3") {
        Football.follow(WR3, 1000)
        controller.moveSprite(WR3, 50, 50)
        scene.cameraFollowSprite(WR3)
    } else if (pass == "RB") {
        Football.follow(RB, 1000)
        controller.moveSprite(RB, 100, 50)
        scene.cameraFollowSprite(RB)
    } else if (pass == "TE") {
        Football.follow(TE, 1000)
        controller.moveSprite(TE, 40, 30)
        scene.cameraFollowSprite(TE)
    } else {
        game.showLongText("ERROR, NOT A VALID RESPONSE", DialogLayout.Bottom)
    }
})
sprites.onOverlap(SpriteKind.ball, SpriteKind.Player, function (sprite, otherSprite) {
    pause(randint(500, 2000))
    PASSING = false
})
function makeDefence () {
    d_line1 = sprites.create(img`
        . . . . 8 8 8 8 8 a . . . . . . 
        . . . 8 8 8 8 3 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 a f f 8 8 . . . 
        . . a a 8 8 a f f f f b 8 . . . 
        . a a a f a 8 b f f f d 8 . . . 
        a a 8 8 d f 8 1 1 1 1 b 8 . . . 
        a a 8 8 d f a a 8 8 8 . . . . . 
        b 1 1 d a 8 8 a a 8 . . . . . . 
        . f f a 8 8 8 8 a . . . . . . . 
        . . f f d d 8 8 f f d d . . . . 
        . . f f d d a a f f d d . . . . 
        . . . f f f f . . . . . . . . . 
        . . a a a f f f . . . . . . . . 
        . . a a a a f f f . . . . . . . 
        `, SpriteKind.DLine)
    d_line2 = sprites.create(img`
        . . . . 8 8 8 8 8 a . . . . . . 
        . . . 8 8 8 8 3 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 a f f 8 8 . . . 
        . . a a 8 8 a f f f f b 8 . . . 
        . a a a f a 8 b f f f d 8 . . . 
        a a 8 8 d f 8 1 1 1 1 b 8 . . . 
        a a 8 8 d f a a 8 8 8 . . . . . 
        b 1 1 d a 8 8 a a 8 . . . . . . 
        . f f a 8 8 8 8 a . . . . . . . 
        . . f f d d 8 8 f f d d . . . . 
        . . f f d d a a f f d d . . . . 
        . . . f f f f . . . . . . . . . 
        . . a a a f f f . . . . . . . . 
        . . a a a a f f f . . . . . . . 
        `, SpriteKind.DLine)
    d_line3 = sprites.create(img`
        . . . . 8 8 8 8 8 a . . . . . . 
        . . . 8 8 8 8 3 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 a f f 8 8 . . . 
        . . a a 8 8 a f f f f b 8 . . . 
        . a a a f a 8 b f f f d 8 . . . 
        a a 8 8 d f 8 1 1 1 1 b 8 . . . 
        a a 8 8 d f a a 8 8 8 . . . . . 
        b 1 1 d a 8 8 a a 8 . . . . . . 
        . f f a 8 8 8 8 a . . . . . . . 
        . . f f d d 8 8 f f d d . . . . 
        . . f f d d a a f f d d . . . . 
        . . . f f f f . . . . . . . . . 
        . . a a a f f f . . . . . . . . 
        . . a a a a f f f . . . . . . . 
        `, SpriteKind.DLine)
    d_line4 = sprites.create(img`
        . . . . 8 8 8 8 8 a . . . . . . 
        . . . 8 8 8 8 3 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 a f f 8 8 . . . 
        . . a a 8 8 a f f f f b 8 . . . 
        . a a a f a 8 b f f f d 8 . . . 
        a a 8 8 d f 8 1 1 1 1 b 8 . . . 
        a a 8 8 d f a a 8 8 8 . . . . . 
        b 1 1 d a 8 8 a a 8 . . . . . . 
        . f f a 8 8 8 8 a . . . . . . . 
        . . f f d d 8 8 f f d d . . . . 
        . . f f d d a a f f d d . . . . 
        . . . f f f f . . . . . . . . . 
        . . a a a f f f . . . . . . . . 
        . . a a a a f f f . . . . . . . 
        `, SpriteKind.DLine)
    d_line5 = sprites.create(img`
        . . . . 8 8 8 8 8 a . . . . . . 
        . . . 8 8 8 8 3 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 a f f 8 8 . . . 
        . . a a 8 8 a f f f f b 8 . . . 
        . a a a f a 8 b f f f d 8 . . . 
        a a 8 8 d f 8 1 1 1 1 b 8 . . . 
        a a 8 8 d f a a 8 8 8 . . . . . 
        b 1 1 d a 8 8 a a 8 . . . . . . 
        . f f a 8 8 8 8 a . . . . . . . 
        . . f f d d 8 8 f f d d . . . . 
        . . f f d d a a f f d d . . . . 
        . . . f f f f . . . . . . . . . 
        . . a a a f f f . . . . . . . . 
        . . a a a a f f f . . . . . . . 
        `, SpriteKind.DLine)
    tiles.placeOnTile(d_line1, tiles.getTileLocation(28, 13))
    tiles.placeOnTile(d_line2, tiles.getTileLocation(28, 12))
    tiles.placeOnTile(d_line3, tiles.getTileLocation(28, 14))
    tiles.placeOnTile(d_line4, tiles.getTileLocation(28, 10))
    tiles.placeOnTile(d_line5, tiles.getTileLocation(28, 16))
    DB1 = sprites.create(img`
        . . . . 8 8 8 8 8 a . . . . . . 
        . . . 8 8 8 8 3 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 a f f 8 8 . . . 
        . . a a 8 8 a f f f f b 8 . . . 
        . a a a f a 8 b f f f d 8 . . . 
        a a 8 8 d f 8 1 1 1 1 b 8 . . . 
        a a 8 8 d f a a 8 8 8 . . . . . 
        b 1 1 d a 8 8 a a 8 . . . . . . 
        . f f a 8 8 8 8 a . . . . . . . 
        . . f f d d 8 8 f f d d . . . . 
        . . f f d d a a f f d d . . . . 
        . . . f f f f . . . . . . . . . 
        . . a a a f f f . . . . . . . . 
        . . a a a a f f f . . . . . . . 
        `, SpriteKind.DLine)
    DB2 = sprites.create(img`
        . . . . 8 8 8 8 8 a . . . . . . 
        . . . 8 8 8 8 3 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 a f f 8 8 . . . 
        . . a a 8 8 a f f f f b 8 . . . 
        . a a a f a 8 b f f f d 8 . . . 
        a a 8 8 d f 8 1 1 1 1 b 8 . . . 
        a a 8 8 d f a a 8 8 8 . . . . . 
        b 1 1 d a 8 8 a a 8 . . . . . . 
        . f f a 8 8 8 8 a . . . . . . . 
        . . f f d d 8 8 f f d d . . . . 
        . . f f d d a a f f d d . . . . 
        . . . f f f f . . . . . . . . . 
        . . a a a f f f . . . . . . . . 
        . . a a a a f f f . . . . . . . 
        `, SpriteKind.DLine)
    DB3 = sprites.create(img`
        . . . . 8 8 8 8 8 a . . . . . . 
        . . . 8 8 8 8 3 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 a f f 8 8 . . . 
        . . a a 8 8 a f f f f b 8 . . . 
        . a a a f a 8 b f f f d 8 . . . 
        a a 8 8 d f 8 1 1 1 1 b 8 . . . 
        a a 8 8 d f a a 8 8 8 . . . . . 
        b 1 1 d a 8 8 a a 8 . . . . . . 
        . f f a 8 8 8 8 a . . . . . . . 
        . . f f d d 8 8 f f d d . . . . 
        . . f f d d a a f f d d . . . . 
        . . . f f f f . . . . . . . . . 
        . . a a a f f f . . . . . . . . 
        . . a a a a f f f . . . . . . . 
        `, SpriteKind.DLine)
    DS = sprites.create(img`
        . . . . 8 8 8 8 8 a . . . . . . 
        . . . 8 8 8 8 3 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 a f f 8 8 . . . 
        . . a a 8 8 a f f f f b 8 . . . 
        . a a a f a 8 b f f f d 8 . . . 
        a a 8 8 d f 8 1 1 1 1 b 8 . . . 
        a a 8 8 d f a a 8 8 8 . . . . . 
        b 1 1 d a 8 8 a a 8 . . . . . . 
        . f f a 8 8 8 8 a . . . . . . . 
        . . f f d d 8 8 f f d d . . . . 
        . . f f d d a a f f d d . . . . 
        . . . f f f f . . . . . . . . . 
        . . a a a f f f . . . . . . . . 
        . . a a a a f f f . . . . . . . 
        `, SpriteKind.DLine)
    MLB1 = sprites.create(img`
        . . . . 8 8 8 8 8 a . . . . . . 
        . . . 8 8 8 8 3 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 a f f 8 8 . . . 
        . . a a 8 8 a f f f f b 8 . . . 
        . a a a f a 8 b f f f d 8 . . . 
        a a 8 8 d f 8 1 1 1 1 b 8 . . . 
        a a 8 8 d f a a 8 8 8 . . . . . 
        b 1 1 d a 8 8 a a 8 . . . . . . 
        . f f a 8 8 8 8 a . . . . . . . 
        . . f f d d 8 8 f f d d . . . . 
        . . f f d d a a f f d d . . . . 
        . . . f f f f . . . . . . . . . 
        . . a a a f f f . . . . . . . . 
        . . a a a a f f f . . . . . . . 
        `, SpriteKind.DLine)
    MLB2 = sprites.create(img`
        . . . . 8 8 8 8 8 a . . . . . . 
        . . . 8 8 8 8 3 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 8 8 a . . . . . 
        . . a 8 8 8 8 8 a f f 8 8 . . . 
        . . a a 8 8 a f f f f b 8 . . . 
        . a a a f a 8 b f f f d 8 . . . 
        a a 8 8 d f 8 1 1 1 1 b 8 . . . 
        a a 8 8 d f a a 8 8 8 . . . . . 
        b 1 1 d a 8 8 a a 8 . . . . . . 
        . f f a 8 8 8 8 a . . . . . . . 
        . . f f d d 8 8 f f d d . . . . 
        . . f f d d a a f f d d . . . . 
        . . . f f f f . . . . . . . . . 
        . . a a a f f f . . . . . . . . 
        . . a a a a f f f . . . . . . . 
        `, SpriteKind.DLine)
    tiles.placeOnTile(MLB1, tiles.getTileLocation(26, 12))
    tiles.placeOnTile(MLB2, tiles.getTileLocation(26, 16))
    tiles.placeOnTile(DB1, tiles.getTileLocation(28, 19))
    tiles.placeOnTile(DB2, tiles.getTileLocation(28, 2))
    tiles.placeOnTile(DB3, tiles.getTileLocation(24, 16))
    tiles.placeOnTile(DS, tiles.getTileLocation(19, 12))
    DB1.follow(WR1, randint(75, 120))
    DB2.follow(WR2, randint(50, 105))
    DB3.follow(WR3, randint(30, 75))
    MLB1.follow(TE, randint(0, 89))
    MLB2.follow(RB, randint(0, 89))
}
let MLB2: Sprite = null
let MLB1: Sprite = null
let DS: Sprite = null
let DB3: Sprite = null
let DB2: Sprite = null
let DB1: Sprite = null
let d_line5: Sprite = null
let d_line4: Sprite = null
let d_line3: Sprite = null
let d_line2: Sprite = null
let d_line1: Sprite = null
let pass = ""
let PASSING = false
let TE: Sprite = null
let LT: Sprite = null
let RT: Sprite = null
let LG: Sprite = null
let RG: Sprite = null
let C: Sprite = null
let RB: Sprite = null
let WR3: Sprite = null
let WR2: Sprite = null
let WR1: Sprite = null
let QB: Sprite = null
let Football: Sprite = null
let lineOfScrimmageY = 0
let lineOfScrimmageX = 0
tiles.setCurrentTilemap(tilemap`level1`)
lineOfScrimmageX = 13
lineOfScrimmageY = 29
makeOffence()
makeDefence()
Football = sprites.create(img`
    ....................
    ....................
    ....................
    ....................
    .....fffffffff......
    ...ffeeeeeeeeeff....
    ..f1eeeeeeeeeee1f...
    .fe1eeeeeeeeeee1ef..
    fee1eee1e1e1eee1eef.
    fee1eee11111eee1eeef
    fee1eee1e1e1eee1eeef
    fee1eeeeeeeeeee1eeef
    .fe1eeeeeeeeeee1eef.
    ..f1eeeeeeeeeee1ef..
    ...ffeeeeeeeeeeff...
    .....ffffffffff.....
    ....................
    ....................
    ....................
    ....................
    `, SpriteKind.ball)
Football.follow(QB, 1000)
tiles.placeOnTile(Football, tiles.getTileLocation(lineOfScrimmageY + 3, lineOfScrimmageX))
game.onUpdateInterval(1000, function () {
    LT.follow(d_line5, randint(0, 89))
    RG.follow(d_line2, randint(0, 89))
    RT.follow(d_line4, randint(0, 89))
    C.follow(d_line1, randint(0, 89))
    LG.follow(d_line3, randint(0, 89))
})
game.onUpdateInterval(1000, function () {
    d_line1.follow(Football, randint(0, 89))
    d_line3.follow(Football, randint(0, 89))
    d_line2.follow(Football, randint(0, 89))
    d_line4.follow(Football, randint(0, 89))
    d_line5.follow(Football, randint(0, 89))
})
