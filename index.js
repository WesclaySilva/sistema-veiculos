class Veiculo {
    constructor(marca, modelo){
        this.marca= marca;
        this.modelo= modelo;
        this.velocidadeAtual= 0;
    }

        acelerar(valor){//soma à velocidade atual
            this.velocidadeAtual += valor;
        }

        frear(valor){//subtrai da velocidade atual (não deixar negativa)
            if(valor <= this.velocidadeAtual){
               this.velocidadeAtual -= valor;
            }else{
                this.velocidadeAtual = 0;
             }
        }

        exibirStatus(){//mostra marca, modelo e velocidade atual
            console.log(`${this.marca} ${this.modelo} - ${this.velocidadeAtual} Km/h`);
        }

    
}

class Carro extends Veiculo {
    constructor(marca, modelo, numeroPortas){
        super(marca, modelo);
        this.numeroPortas= numeroPortas;
        this.portaMalas= "close";
    }

    abrirPortaMalas(openOrClose){
        if(openOrClose === this.portaMalas){
            console.log("Porta-malas fechado.");
            console.log("--------------------");
        }else if(openOrClose === "open"){
            this.portaMalas = openOrClose;
            console.log("Porta-malas aberto.");
            console.log("-------------------");
        }
    }
}

class Moto extends Veiculo{
    constructor(marca, modelo, cilindrada){
        super(marca, modelo);
        this.cilindrada= cilindrada;
        this.ligDeslig = "on";
    }

    darPartida(onOff){
        if(onOff === this.ligDeslig){
            console.log("Motor ligado.");
            console.log("-------------");
        }else if(onOff === "off"){
            this.ligDeslig = onOff;
            console.log("Motor desligado.");
            console.log("----------------");
        }
    }
}

const carro = new Carro("Toyota", "Corolla", 4);
const moto = new Moto("Honda", "CB500", 500);

carro.acelerar(60);
carro.exibirStatus();
carro.abrirPortaMalas("open");

moto.acelerar(80);
moto.frear(70);
moto.exibirStatus();
moto.darPartida("on");
