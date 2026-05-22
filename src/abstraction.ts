//abstraction means amar kase ekta idea thakbe kintu real application ta thakbe na.

/**
 * 1.interface diye
 * 2.Abstract class diye
 */

//1.using interface
//idea
// interface MediaPlayer{
//     play():void;
//     pause():void;
//     stop():void
// }
//implementation
// class MusicPlayer implements MediaPlayer{
//     play(): void {
//         console.log('Music played..')
//     }
//     pause(): void {
//         console.log('music puased')
//     }
//     stop(): void {
//         console.log('music stoppped')
//     }
// }

// const myPlayer=new MusicPlayer()
// myPlayer.play()

//2.using abstract
//idea
abstract class MediaPlayer {
  abstract play(): void;
  abstract pause(): void;
  abstract stop(): void;
}
//implementation
class MyPlayer extends MediaPlayer {
  play(): void {
    console.log("Music played..");
  }
  pause(): void {
    console.log("music puased");
  }
  stop(): void {
    console.log("music stoppped");
  }
}

const myPlayer1=new MyPlayer()
myPlayer1.play()
