const a = [
    {
        a:1
    },
    {
        a:2
    },
    {
        a:2
    },
    {
        a:3
    },
    {
        a:4
    },
    {
        a:5
    },
    {
        a:6
    },
]

console.log(a.reduce((s, b) => s = b.a, 5))
