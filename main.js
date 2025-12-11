
    let n1 = prompt(' digite o primeiro numero...');
    
    let opr = prompt('digite  operacao...');
    while(opr != '+' && opr != '-' && opr != '*' && opr != '/' ){
       
       alert(' escolha uma dessas opcoes : + , - , * , /.');
        opr = prompt('digite  operacao...');
    }

    let n2 = prompt(' digite o segundo numero...');

    n1 = parseInt(n1);
    n2 = parseInt(n2);
    
    let resultado = 0 ;
    if (opr == '*'){
        resultado = n1 * n2;
    }
    else if (opr == '+'){
        resultado = n1 + n2;
    }
    else if (opr == '-'){
        resultado = n1 - n2;
    }
    else if (opr == '/'){
        resultado = n1/n2;
    }

    alert('o resultado da sua conta foi de : '+resultado);

