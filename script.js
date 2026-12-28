var tl=gsap.timeline({
    scrollTrigger:{
        trigger:".two",
        start:"0% 100%",
        end:"50% 50%",
        scrub:"true",
       // markers:true,

    }
})
tl.to("#perfume5",{
    top:"105%",
    left:"3%"
},'flower')
tl.to("#flower2",{
    top:"110%",
    left:"3%"
},'flower')
tl.to("#flower3",{
    top:"150%",
    right:"10%"
},'flower')



var tl2=gsap.timeline({
    scrollTrigger:{
        trigger:".three",
        start:"3% 95%",
        end:"50% 50%",
        scrub:"true",
      //  markers:true,

    }
})
tl2.from("#perfume6",{
    x: -200,
    rotate: -60,
    opacity: 0,
    scale: 0.8,
    duration: 1.8,
    ease: "expo.out"
},'sk');

tl2.from("#perfume7", {
    x: 200,
    rotate: 60,
    opacity: 0,
    scale: 0.8,
    duration: 1.8,
    ease: "expo.out"
},'sk');
tl2.to("#perfume5",{
    top:"215%",
    left:"32%",
    width:"35%",
     duration: 1.8,
    

},'sk')
tl2.to("#flower2",{
    top:"213%",
    left:"10%",
    width:"20%",
     duration: 1.8,
    

},'sk')

tl2.to("#flower3",{
    top:"213%",
    left:"70%",
    width:"20%",
     duration: 1.8,
    

},'sk')