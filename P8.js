<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BOOK GENIUS</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.1/dist/css/bootstrap.min.css" 
    rel="stylesheet" 
    integrity="sha384-iYQeCzEYFbKjA/T2uDLTpkwGzCiq6soy8tYaI1GyVh/UjpbCx/TYkiZhlZB6+fzT"
     crossorigin="anonymous">


    <link rel="stylesheet" href="https://unpkg.com/swiper@8/swiper-bundle.min.css"/>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.1.1/css/all.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css"/>
    <link rel="stylesheet" type="text/css" href="bookView.css">
    <link href='https://fonts.googleapis.com/css?family=Inter' rel='stylesheet'>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap" rel='stylesheet'>
    <link href="https://fonts.googleapis.com/css?family=Montserrat:400,500,700,900|Ubuntu:400,500,700" rel="stylesheet">
    
    <style>
      @import url('https://db.onlinewebfonts.com/c/b1f909b1cb3adb801a92229ea92613e1?family=Script+MT+Bold');
      @import url('https://fonts.googleapis.com/css2?family=Montserrat&display=swap');
       .maincon{
        margin-bottom: 200px;
        justify-content: center;
       }
      .book{
        display: flex;
        align-items: center;
        width: 1500px;
        height: 200px;
        background-color: #ffffff;
        border-radius: 30px;
        margin: 30px;
        margin-left: 100px;
        box-shadow: 1px 4px 50px 4px rgba(0, 0, 0, 0.25);
        }
        .book:hover{
            position: relative;
            width: 1550px;
            height: 205px;
        }
        .img img{
            width: 120px;
            margin-left: 50px;
            border-radius: 20px;
        }
        .disc{
            
        }
        .bname{
            margin-left: 0px;
            font-family: 'Poppins';
            font-style: normal;
            font-weight: 700;
            font-size: 50px;
            line-height: 70px;
            text-align: center;
            color: #536872;
            position: relative;
            bottom: 0px;
        }
        .bdisc{
            font-family: 'Poppins';
            font-style: normal;
            font-weight: 600;
            font-size: 15px;
            line-height: 24px;
            color: #708090;
           margin-left: 100px;
           margin-right: 100px;
           position: relative;
        }
        .maincon a{
            text-decoration: none; 
            color: inherit; 
            display: block; 
            height: 100%; 
        }


        .footer{
            position: fixed;
            bottom: 0px;
            width: 100%;
        }
    </style>
  </head>
  <body>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.1/dist/js/bootstrap.bundle.min.js" integrity="sha384-u1OknCvxWvY5kfmNBILK2hRnQC3Pr17a+RTT6rIHI7NnikvbZlHgTPOOmMi466C8" crossorigin="anonymous"></script>
    
   <header class = "header" id="header">
    <nav class = "title">
    <a href="#" class="pinoy" style = "text-decoration: none">BOOK GENIUS <i class="fas fa-book-open"></i> </a>
    </nav>
    
  </header>

    <!-- HEADER NAVBAR -->
   
    <div class="choices" id="choices">
      <nav class="navbar">
         <a href="homepage.html" style = "text-decoration: none">Home</a>
         <a href="findbooks.html"  style = "text-decoration: none" >Find Books</a>
         <a href="bookview.html"  style = "text-decoration: none">Categories</a>
      </nav>
   </div>
   <!--main content -->
   <div class="maincon">

    <a href="hs1.html">
        <div class="book">
            <div class="img">
             <img src="https://cdn.bookey.app/20220225213108780/20220225214332869.jpg" alt="cover image">
            </div>
            <div class="disc">
              <h1 class="bname">On Immunity</h1>
              <p class="bdisc">Do you think you know about vaccines? Do you ever worry about their safety? Do you find it difficult to trust the government and medical authorities? To help consider the issues at stake when deciding whether or not to vaccinate your children, this book offers a series of perspectives on society, human nature, medicine, and science. They are the views of an inquisitive mother seeking answers. The book comes highly recommended by Bill Gates and Mark Zuckerberg. It was a 2014 New York Times Best Book of the Year, a finalist for the 2014 National Book Critics Circle Award, and a 2015 selection in the Mark Zuckerberg book club.</p>
            </div>
          </div>
      </a>
      <a href="hs2.html">
        <div class="book">
            <div class="img">
             <img src="https://cdn.bookey.app/20211015173518620/20211015174119786.jpg" alt="cover image">
            </div>
            <div class="disc">
              <h1 class="bname">How Not to Die</h1>
              <p class="bdisc">Could we live longer and healthier lives simply by making slight changes to our diet? In his book, Michael Greger, MD, shares how a whole-food, plant-based diet can produce amazing health benefits! He claims that our genes only contribute 10-20% to our risk when it comes to major life-threatening diseases! Furthermore, research data have proved that the impact of genetics on our health can be largely influenced by diet. In other words, the health of you and your family is determined by what’s on your dining table.</p>
            </div>
          </div>
      </a>
      <a href="hs3.html">
        <div class="book">
            <div class="img">
             <img src="https://cdn.bookey.app/20201229171809364/20201229171851411.jpg" alt="cover image">
            </div>
            <div class="disc">
              <h1 class="bname">The Inner Game of Tennis</h1>
              <p class="bdisc">What’s the key to winning a game when you meet your opponent on the tennis court? How can someone with the best physique and the highest technical skill still lose the game? This book reveals that every game comprises two parts, an outer game and an inner game. Players play an inner game within their minds as they play the physical outer game against their opponent. Peak performance occurs only when the mind is calm and at one with the body. This book will give you a glimpse into the psychology of peak performance through the medium of tennis.</p>
            </div>
          </div>
      </a>
      <a href="hs4.html">
        <div class="book">
            <div class="img">
             <img src="https://cdn.bookey.app/20201003130617198/20201003130701176.jpg" alt="cover image">
            </div>
            <div class="disc">
              <h1 class="bname">Born to Run</h1>
              <p class="bdisc">Do you run every day? Do you feel pain when you run? In fact, humans are born to run with extremely springy legs and dense sweat glands, which allow us to run and cool off simultaneously. The greatest distance runners on earth are the reclusive Tarahumara, who live in the Copper Canyons of Mexico. They chase prey in the mountain and can run for dozens of hours without getting injured. This book unveils the mysteries of the Tarahumara and their secrets about running.</p>
            </div>
          </div>
      </a>
      <a href="hs5.html">
        <div class="book">
            <div class="img">
             <img src="https://cdn.bookey.app/20200523131718132/20201010174342692.jpg" alt="cover image">
            </div>
            <div class="disc">
              <h1 class="bname">Willpower</h1>
              <p class="bdisc">Do pop-up ads at work distract you? Have you consistently failed to quit smoking, even though you know it’s harmful to your health? Every day, we struggle with “doing stuff we know is bad,” and the primary reason is weak willpower. However, in fact, willpower, like our muscles, can be exercised, and enhanced through nutritional supplements. This book will reveal the secrets of willpower from both a psychological and biological perspective.</p>
            </div>
          </div>
      </a>
      
      

   </div>
   
   <!-- FOOTER CONTENT-->
   <section class="foot">
    <footer class = "footer">
      <div class = "footerIcons">
        <a class = "footerIcons" style = 'text-decoration: none'>CONTACT US </a>
        <a class = "footerIcons" style = 'text-decoration: none'><i class = "fab fa-facebook"></i></a>
        <a class = "footerIcons" style = 'text-decoration: none'><i class = "fab fa-linkedin"></i></a>
        <a class = "footerIcons" style = 'text-decoration: none'><i class = "fa-solid fa-envelope"></i></a>
        

      </div>
    </footer>
   </section>

   <!--==================== JS LINK====================-->
   <script src="https://cdn.lordicon.com/lusqsztk.js"></script>
   <script src="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js"></script>
   <script src="https://unpkg.com/swiper@8/swiper-bundle.min.js"></script>

   <!--==================== MAIN JS ====================-->
  <script type="text/javascript" src="main.js"></script>


     
  </body>
</html>