const keyWords = ['for', 'if', 'else', 'elif', 'break', 'while'];

function highlightCode(data){
       data = data.replace(/&/g,'&amp;')
              .replace(/</g,'&lt;')
              .replace(/>/g,'&gt;');


     keyWords.forEach(function(word){
         const regex = new RegExp('\\b('+word+')\\b','g');
         data = data.replace(regex,'<span class="keyword">$1</span>');
     })
     return data;
}

$(document).ready(function(){
     $('#codeInput').on('input scroll',function(){
     const data  = $(this).val();
     const highlightedCode = highlightCode(data);
     $('#codeDisplay').html(highlightedCode);     

     $('#codeDisplay').scrollTop($(this).scrollTop());
     $('#codeDisplay').scrollLeft($(this).scrollLeft());

     })
})


















































// const keyWords = ['for','if','else','elif','break','while'];

// function highlightCode(data){
//      data = data.replace(/&/g,'&amp;')
//             .replace(/</g,'&lt;')
//             .replace(/>/g,'&gt;')
           

//      keyWords.forEach(function(word){
//           const regex = new RegExp('\\b('+word+')\\b','g');
//           data =  data.replace(regex,'<span style="color: red; vertical-align:baseline;">$1</span>');
//      })
//             return data;
// }


// $(document).ready(function(){
//      $('#codeInput').on('input scroll',function(){
//           const data = $(this).val();
//           const highlightedCode = highlightCode(data);
//           $('#codeDisplay').html(highlightedCode);

//           $('#codeDisplay').scrollTop($(this).scrollTop());
//           $('#codeDisplay').scrollLeft($(this).scrollLeft());
//      })
// })



















