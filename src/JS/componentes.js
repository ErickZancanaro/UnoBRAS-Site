const componentes = [
    {
        nome: "Protoboard",
        imagem: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSuyd6MtyyU3E2ALYJmyVx9tWdhvfF22-vsaibEhfbs9VGIJ-u4839i0CMX55lPeE_jGEUHfHDkXDu9C5uyUvsAvz6n2giR",
        descricao: "Usada como placa auxiliar de ensaio, os jumpers são conectados aqui para que seja possível montar circuitos mais complexos. Asset indispensável para a montagem de qualquer circuito.",
        entradas: ""
    },
    {
        nome: "Jumpers",
        imagem: "https://cdn.awsli.com.br/600x450/969/969921/produto/44530634/ac0090bb85.jpg",
        descricao: "Cabos que criam pontes de comunicação entre o Arduíno e os itens, como protoboards e os assets.",
        entradas: ""
    },
    {
        nome: "Resistores",
        imagem: "https://cdn.ready-market.com.tw/6bd0457c/Templates/pic/Surge-Safety-Resistor-SSR.jpg?v=ef963ce6",
        descricao: "Pequenas peças que controlam a voltagem que será enviada para um objeto. Existem milhares de resistores com resistências diferentes e cada um possui uma sequência de cores específica.",
        entradas: ""
    },
    {
        nome: "LEDs",
        imagem: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQarQOvfu0m3Iv-gy18_u7joZdIFGq-ygvTxUCZJMMH0PH8ZYwXNofjTSS0n36RxtNBg9RmyCeJa1MlscSUlLoWVps7w8yEQANC9DOVmWo36Wk64INBr5CN",
        descricao: "Item simples e de coloração fixa. Usados para testes de placa, montagem de circuitos simples, etc. Sua montagem exige uso de resistores de ao menos 220 ohms. Para circuitos complexos é recomendado usar o LED-RGB.",
        entradas: "Composto por uma entrada Positiva (Perna Maior) e uma negativa (Perna Menor)."
    },
    {
        nome: "LEDs-RGB",
        imagem: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTLv6IAHl9NAafoOphDU1oNp_gk09OuxBz8J4PXA3dqj-jAHqeu4RaSPmjUmAfUaKisRkqEMZy6nsVy8L9Mt4XGWWNAuZl9LVq42SYsobHl3gabWGoTvk5S",
        descricao: "Item simples de entrada analógica para controle da dosagem RGB. Exige um cabo de saída para cada cor, módulos com resistores embutidos são recomendados. Ideal para circuitos complexos que utilizam de múltiplas cores por ser mais eficiente.",
        entradas: "Composto por entradas Red-Green-Blue e Catódica (Negativa/GND)"
    },
    {
        nome: "Potenciômetros",
        imagem: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQ_C9HcLY6kvH6uuXtQj6BPRSPNZuBucFLozn79Hgof5FWd7LJeekIheFBGtDHppyUzZLXYSqGT4PM156czbsm0HWMqbqZVzjd0TEs_TQ-618JVzutDiG6HMVxsdGq71D620qQRe_cZfeY&usqp=CAc",
        descricao: "Manipula a saída, controlando direção, emissão de luz, transparência, etc.",
        entradas: "Composto por uma entrada VCC (5V), uma analógica e uma negativa."
    },
    {
        nome: "Servos Motores",
        imagem: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQjP37LK6wnbXGcZ5aYFXgJTnXs2Xe_jLO42r_CNv9t3QL3qn9iVinAS747b1kddH7d6tFvSpygQ4wzx5dbvVDdFFeYKAukeXLMmzrssf48IHZih4yAjnutC7y-nhpFJuGn02QmxTPNpZwV&usqp=CAc",
        descricao: "Motores simples que giram, usados para criar movimentação automática. Os principais modelos possuem limitação de 180 graus.",
        entradas: "Composto por uma entrada VCC, PWM, GND. Exige biblioteca para setup no código."
    },
    {
        nome: "Sensor de Iluminação",
        imagem: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTMKFnMTOOIh-S8nUBvsaliJv2lsfQ8ka_8XL12ZjnMXm11NFBd4Hj4N_ypLC56smojw-Tit4Qis6f3irO38FSmIiRek3t_JbLYr7QWPKQ_ZLVTpF9mDXwz4uF2Bho4RmowhNk1-z3Dqw&usqp=CAc",
        descricao: "Sensor de luz com resistência que envia energia baseando-se na ausência de iluminação do ambiente. O sensor filtra de 0 a 1023 máx.",
        entradas: "Composto por uma entrada VCC e uma GND, o cabo de detecção deve ir após a filtragem antes do GND."
    },
    {
        nome: "Sensor de Temperatura",
        imagem: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRMzKqJOmAQoGDMQAyNi8lGIn4w9cZz0bx2EPokAWaNzT8Bftvr3jt0TgTiJGjyqeF_Kn7G6aorS0bn43k5ITR7FW7jECUnQw",
        descricao: "Sensor de temperatura com resistência que através da voltagem, traduz para Fahrenheit.",
        entradas: "Composto por uma entrada VCC, uma GND e uma analógica."
    },
    {
        nome: "Displays",
        imagem: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQM4g_TxuJv_ql9pQtIYAiVP8ub-wZooJLhJGHDjcEwarKKOru2SNJbaoV3F9jJRAgNVCLZxzB68lwE9Tbu0ii1eyonzz53H4yA5BBRjJ45_vgpNbWCUkSaUGu43EI3DB04LUayDAJ28VY&usqp=CAc",
        descricao: "Telas de display simples como LCD, Display de 7 segmentos X dígitos e OLED, funcionam para transmitir textos ou números.",
        entradas: "Compostos sempre por uma GND, uma VCC e entradas analógicas."
    },
    {
        nome: "Sensor Ultrassônico",
        imagem: "https://images.tcdn.com.br/img/img_prod/650361/sensor_ultrassonico_hc_sr04_sensor_de_distancia_241_1_f8752df5ed253ef25ef00c3549a12768.png",
        descricao: "Sensor que detecta por meio de ondas ultrassônicas qualquer objeto em um raio de (a depender do modelo) 320cm.",
        entradas: "Composto por uma GND, uma VCC e uma de emissão (trigger) e uma de listener (echo)."
    },
    {
        nome: "Push Buttons",
        imagem: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQ9PhCfW5OtSPGA_lA186kdvY-2XTW2PBXm6L3bq7izGwhbYdhHZjmiQ1yk8lD-JlyIvjzA5uDYtArzdrbgIP9OYtNsnGy3WvoKRHIowXDMualzuqNTRbQnxEmTg6M7aXP5Q16u7ZU&usqp=CAc",
        descricao: "Cumprem a função de botões.",
        entradas: "Não possui entradas positivas, exige apenas uma GND e uma PWM."
    },
    {
        nome: "Multímetro",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7vpP2tTdNejS82YC2bxmXlIVHvUrhKR5lBA&s",
        descricao: "Peça que permite acompanhar a passagem de energia por uma coluna.",
        entradas: "Composto por uma entrada positiva e uma negativa."
    },
    {
        nome: "Sensor de Umidade",
        imagem: "https://cdn.awsli.com.br/600x700/468/468162/produto/19414371/1ceaf2d245.jpg",
        descricao: "Sensor que detecta a umidade do ambiente.",
        entradas: "Composto por uma entrada VCC, uma GND e uma de sinal."
    },
    {
        nome: "Motor de Vibração",
        imagem: "https://institutodigital.com.br/wp-content/uploads/2026/06/2222.png",
        descricao: "Motor que realiza vibrações.",
        entradas: "Composto por uma entrada positiva e uma negativa."
    },
    {
        nome: "Buzzer (Piezo)",
        imagem: "https://cdn.awsli.com.br/600x700/2599/2599375/produto/21647354427051bd7e4.jpg",
        descricao: "Emissor de som.",
        entradas: "Composto por uma entrada positiva e uma negativa."
    },
    {
        nome: "Sensor Infravermelho",
        imagem: "https://cdn.awsli.com.br/380x380/468/468162/produto/19414242d81ffcec7b.jpg",
        descricao: "Sensor que capta raios INFRARED e decodifica, traduzindo isso para o código.",
        entradas: "Composto por uma entrada VCC, uma GND e uma de saída."
    },
    {
        nome: "Motores CC",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCHdZFDity6UyFkgMqjJ-gfpazlcEkIjzf1g&s",
        descricao: "Motor que converte energia elétrica em energia mecânica.",
        entradas: "Composto por dois terminais de recebimento."
    },
    {
        nome: "Capacitores",
        imagem: "https://cdn.awsli.com.br/300x300/2406/2406079/produto/226015169/sem-t-tulo-fd3u53b1pe.png",
        descricao: "Armazenam e liberam energia elétrica temporariamente, ajudando a estabilizar tensões e filtrar ruídos em circuitos como os de 100 nF (104) e eletrolíticos.",
        entradas: "Modelos eletrolíticos são polarizados (terminal positivo e negativo/faixa); cerâmicos geralmente não têm polaridade definida."
    },
    {
        nome: "Diodos (1N4007)",
        imagem: "https://www.pontodaeletronica.com.br/media/catalog/product/cache/9bf3ee063a9af3fb3ef7ad767be73a58/1/N/1N4007_PSN.webp",
        descricao: "Permitem a passagem de corrente elétrica em apenas um sentido (do ânodo para o cátodo), servindo para retificação, proteção contra inversão de polaridade e supressão de picos em bobinas/relés.",
        entradas: "Dois terminais polarizados: Ânodo (positivo) e Cátodo (negativo, marcado com faixa no corpo do componente)."
    },
    {
        nome: "Transistores (BC547 / 2N2222)",
        imagem: "https://cdn.awsli.com.br/600x700/2599/2599375/produto/216434602f39806f991.jpg",
        descricao: "Componentes semicondutores usados para chaveamento e amplificação de sinais; em modelos NPN como BC547 e 2N2222, uma pequena corrente na base controla a passagem entre coletor e emissor.",
        entradas: "Três terminais: Base (controle), Coletor e Emissor (verifique o pinout exato no datasheet do encapsulamento)."
    },
    {
        nome: "Módulo Relé 5V",
        imagem: "https://cdn.awsli.com.br/600x1000/573/573703/produto/24279656/067636b397.jpg",
        descricao: "Funciona como uma chave mecânica controlada pelo Arduino para acionar cargas de maior tensão ou corrente (como lâmpadas e motores) de forma isolada.",
        entradas: "Controle/alimentação: VCC (5V), GND e pino(s) de sinal IN (ex.: IN1); carga: bornes COM, NA e NF."
    },
    {
        nome: "Sensor PIR (HC-SR501)",
        imagem: "https://cdn.awsli.com.br/600x700/468/468162/produto/19414388/sensor-de-movimento-presenca-pir-aea8b3d8.jpg",
        descricao: "Sensor infravermelho passivo que detecta variações de radiação térmica emitida por corpos em movimento, com ajustes de sensibilidade e tempo de saída na placa.",
        entradas: "Três pinos: VCC, GND e OUT (saída digital de sinal)."
    },
    {
        nome: "Módulo Bluetooth (HC-05)",
        imagem: "https://media.printables.com/media/prints/fd685aba-98f9-4a4c-8fb3-46a47d78265b/images/13098470_44ca5da5-787c-4877-8c4b-f774334cd94e_525440b7-a848-43f4-b86d-1d90b7e8773f/thumbs/inside/1280x960/png/mighty-bombul-4.webp",
        descricao: "Adiciona comunicação sem fio via Bluetooth serial ao Arduino para troca de dados com celulares, computadores ou outros módulos, podendo operar em modos mestre ou escravo.",
        entradas: "Pinos principais: VCC, GND, TXD e RXD (além de pinos de configuração como EN/KEY e STATE)."
    },
    {
        nome: "Sensor DHT11 / DHT22",
        imagem: "https://www.makerguides.com/wp-content/uploads/2019/08/DHT11-with-Arduino-UNO-wiring-diagram-schematic-728x410.jpg",
        descricao: "Sensores digitais para medição de temperatura e umidade do ar em projetos de monitoramento ambiental e automação.",
        entradas: "Alimentação (VCC e GND) e pino de dados digital (DATA/OUT)."
    },
    {
        nome: "Ponte H (L298N)",
        imagem: "https://arduinoecia.com.br/wp-content/uploads/2014/08/Ponte-H-L298n.jpg",
        descricao: "Driver de potência que permite controlar o sentido de rotação e a velocidade (via PWM) de até dois motores CC ou um motor de passo.",
        entradas: "Alimentação/motores (VCC, GND, OUT1–OUT4) e controle (IN1–IN4 e pinos Enable ENA/ENB)."
    },
    {
        nome: "Módulo RTC (DS3231 / DS1307)",
        imagem: "https://cdn.awsli.com.br/600x450/710/710156/produto/29922666/dba9679153.jpg",
        descricao: "Relógio de tempo real com bateria de backup que mantém data e hora precisas mesmo quando o Arduino é desligado.",
        entradas: "Alimentação (VCC e GND) e comunicação I2C (SDA e SCL)."
    },
    {
        nome: "Sensores de Gás (MQ-2 / MQ-135)",
        imagem: "https://www.makerhero.com/wp-content/uploads/2022/02/3-1.jpg",
        descricao: "Sensores resistivos aquecidos para detecção de gases e fumaça (como GLP, metano, fumaça ou compostos presentes na qualidade do ar), com ajuste de sensibilidade no módulo.",
        entradas: "Quatro pinos: VCC, GND, AO (saída analógica) e DO (saída digital)."
    },
    {
        nome: "Módulo Cartão SD",
        imagem: "https://arduinoecia.com.br/wp-content/uploads/2014/11/Modulo-SD-Card-Arduino.png",
        descricao: "Permite ler e gravar arquivos de dados (como logs de sensores) em cartões de memória usando a interface SPI.",
        entradas: "Alimentação e pinos SPI (CS, SCK, MOSI, MISO e GND)."
    },
    {
        nome: "Encoder Rotativo (KY-040)",
        imagem: "https://cdn.awsli.com.br/600x700/95/95881/produto/92847948/c9086f3a78.jpg",
        descricao: "Detecta giro contínuo em ambos os sentidos e o sentido de rotação por sinais defasados, além de contar com clique no eixo.",
        entradas: "Alimentação (+ e GND), sinais de quadratura (CLK e DT) e botão (SW)."
    },
    {
        nome: "Sensor de Som (KY-038)",
        imagem: "https://images.tcdn.com.br/img/img_prod/557243/modulo_sensor_de_som_ky_038_com_microfone_252_2_66310eef8c5a3d3bd3e16831eed42f53.png",
        descricao: "Capta variações de ondas sonoras por microfone com ajuste de sensibilidade via potenciômetro para detecção de ruídos e acionamentos.",
        entradas: "Quatro pinos: VCC (+), GND (G), A0 (saída analógica) e D0 (saída digital)."
    },
    {
        nome: "Módulo RFID (RC522)",
        imagem: "https://arduinoecia.com.br/wp-content/uploads/2014/12/Kit_Modulo_Rfid_Mfrc522_1356_Mhz.png",
        descricao: "Leitor e gravador por aproximação em 13,56 MHz compatível com tags e cartões MIFARE, muito usado em controle de acesso.",
        entradas: "Alimentação (geralmente 3,3V e GND) e barramento SPI (SDA/SS, SCK, MOSI, MISO e RST)."
    }
];

function renderizarComponentes() {
    const container = document.getElementById("assets-list");
    if (!container) return;

    container.innerHTML = "";

    componentes.forEach((item) => {
        const col = document.createElement("div");
        col.className = "col";

        const article = document.createElement("article");
        article.className = "assts d-flex flex-column align-items-start justify-content-start text-start";

        const img = document.createElement("img");
        img.src = item.imagem;
        img.alt = item.nome;
        img.className = "icon";

        const txtSection = document.createElement("section");
        txtSection.className = "txt d-flex flex-column align-items-start text-start w-100";

        const h1 = document.createElement("h1");
        h1.textContent = item.nome;

        const pDesc = document.createElement("p");
        pDesc.textContent = item.descricao;

        txtSection.appendChild(h1);
        txtSection.appendChild(pDesc);

        if (item.entradas) {
            const pEntradas = document.createElement("p");
            const strong = document.createElement("strong");
            strong.textContent = "Entradas: ";
            pEntradas.appendChild(strong);
            pEntradas.appendChild(document.createTextNode(item.entradas));
            txtSection.appendChild(pEntradas);
        }

        article.appendChild(img);
        article.appendChild(txtSection);
        col.appendChild(article);
        container.appendChild(col);
    });
}

document.addEventListener("DOMContentLoaded", renderizarComponentes);