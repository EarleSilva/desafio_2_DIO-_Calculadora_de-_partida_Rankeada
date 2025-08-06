let saldo = saldoVitorias(20,5)
let classificacao = calcularRank(saldo)

console.log("O heroi tem saldo de " + saldo + " e está no rank " + classificacao)

function saldoVitorias(vitorias, derrotas){
	let saldo = vitorias - derrotas
    return saldo
}

function calcularRank(saldo){

	switch (true){
     	case saldo < 10:
     		rank = "Ferro"
     		break;
    
     	case saldo >= 11 && saldo < 20:
     		rank = "Bronze"
     		break;
    
     	case saldo >= 21 && saldo < 50:
     		rank = "Prata"
     		break;
    
     	case saldo >= 51 && saldo < 80:
     		rank = "Ouro"
     		break;
    
     	case saldo >= 81 && saldo < 90:
     		rank = "Diamante"
     		break;
    
     	case saldo >= 91 && saldo < 100:
     		rank = "Lendário"
     		break;
    
     	case saldo >= 101:
     		rank = "Imortal"
     		break;
    }
  return rank
}