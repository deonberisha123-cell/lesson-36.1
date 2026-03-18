// $(window).ready(function(){
//     alert('its working');
// })

// $('#header');
// $('li');
// $('ul li');
// $('.student');
// $('a.test:first');
// $('tr:odd');
// $('#myForm :input');
// $('div:visible');
// $('div:animated');

$('li').click(function(){
    alert('clicked')
});

$('#btn').click(function(){
    console.log($('#h1').text());
    $('h1').text('Testing Text');
    $('h1').append('Extra');
});

$('#btn2').on('click', function(){
    console.log('second button is clicked')
});

$('#myDiv').click(function(){
    $(this).addClass('clicked');
})

.find('span')
.attr('title','Hover over me');


$('#btn3').click(function(){
    $('.hidden').show('slow');
});

$('#btn4').click(function(){
    $('.hidden').hide();
});

$('.square').click(function(){
    $('.square').animate({
        'width': '200px',
        'height':'200px'
    });
});



$('.testing').click(function(){
    $('.testing').animate({
        'left':'+=50px',
        'fontSize' : '30px'
    },
    300,
    function(){
        console.log('animation is completed')
    }
);
});

