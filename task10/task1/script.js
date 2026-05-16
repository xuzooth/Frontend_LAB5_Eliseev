const app = new PIXI.Application({
    width: 400,
    height: 400,
    background: '#1a1a2e',
});

document.body.appendChild(app.view);

const rect = new PIXI.Graphics();
rect.beginFill(0x4fc3f7);
rect.drawRect(-60, -30, 120, 60);
rect.endFill();

rect.x = app.screen.width / 2;
rect.y = app.screen.height / 2;

app.stage.addChild(rect);

app.ticker.add(() => {
    rect.rotation += 0.02;
});
