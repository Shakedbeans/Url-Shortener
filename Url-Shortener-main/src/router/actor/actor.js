import express from 'express'

const routerActor = router.json()

routerActor.get("/actor", function(req, res) {
    const id = req.query.id
    res.json({
        message: "ok"
    })
});

routerActor.get("/actor", function(req, res) {
    res.json({
        message: "ok"
    })
});