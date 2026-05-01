<!DOCTYPE html>

<html lang="en">

<head>
    <title>Quiz </title>

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="author" content="Annie Wu">
    <meta name="description" content="A minimal and simple music player UI design">

    <link rel="preconnect" href="https://fonts.gstatic.com">
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans&display=swap" rel="stylesheet">
    <link href="audio.css" rel="stylesheet" >
    <link href="/bookview.css" rel="stylesheet" >
    <link href="quiz.css" rel="stylesheet" >
    
</head>

<body>
    <header class = "header" id="header">
        <nav class = "title">
        <a href="#" class="pinoy" style = "text-decoration: none">BOOK GENIUS <i class="fas fa-book-open"></i> </a>
        </nav>
        
    </header>
  
    <div class="choices" id="choices">
        <nav class="navbar">
        </nav>
     </div>
    <div class="contt">
        <div align="center" class="he"><h1>QUIZ</h1></div>
        
        <div class="qn">
            <div class="q">What is name of the author</div>
            <div class="ans">
                <div>
                    <div class="opn o1" onclick="wrong()"> Alen walker </div>
                    <div class="opn o2" onclick="correct()">  Meredith Broussard </div>
                </div>
                <div>
                    <div class="opn o3" onclick="wrong()"> Angelo Mathews</div>
                    <div class="opn o4" onclick="wrong()"> none of the above</div>
                </div>
            </div>
        </div>

        <div class="qn">
            <div class="q">What is name of the book</div>
            <div class="ans">
                <div>
                    <div class="opn o1" onclick="wrong()"> why we wake </div>
                    <div class="opn o2" onclick="wrong()"> where to sleep </div>
                </div>
                <div>
                    <div class="opn o3" onclick="correct()">Artificial Unintelligence </div>
                    <div class="opn o4" onclick="wrong()"> none of the above</div>
                </div>
            </div>
        </div>
     
    </div>
    
    <div class="footer">
        <h1 id="ans">Answer</h1>
        <h1 id="cor"></h1>
    </div>

    <audio id="correct" src="correct-sound.mp3"></audio>
    <audio id="wrong" src="wrong-sound.mp3"></audio>
    <script src="quiz.js"></script>

</body>

</html>