const gameData = {
    easy: [
        { name: "JavaScript", category: "Linguagens de Programação" },
        { name: "Python", category: "Linguagens de Programação" },
        { name: "React", category: "Frameworks / Bibliotecas" },
        { name: "MySQL", category: "Banco de Dados Relacional" },
        { name: "MongoDB", category: "Banco de Dados Não Relacional" }
    ],
    medium: [
        { name: "Java", category: "Linguagens de Programação" },
        { name: "C#", category: "Linguagens de Programação" },
        { name: "Angular", category: "Frameworks / Bibliotecas" },
        { name: "PostgreSQL", category: "Banco de Dados Relacional" },
        { name: "Redis", category: "Banco de Dados Não Relacional" },
        { name: "Vue.js", category: "Frameworks / Bibliotecas" },
        { name: "Laravel", category: "Frameworks / Bibliotecas" },
        { name: "Express", categoria: "Frameworks / Bibliotecas" },
        { name: "SQLite", categoria: "Banco de Dados Relacional" },
        { name: "Hive", categoria: "Banco de Dados Não Relacional" },
    ],
    hard: [
        { name: "Go", category: "Linguagens de Programação" },
        { name: "Rust", category: "Linguagens de Programação" },
        { name: "Spring Boot", category: "Frameworks / Bibliotecas" },
        { name: "Oracle", category: "Banco de Dados Relacional" },
        { name: "Cassandra", category: "Banco de Dados Não Relacional" },
        { name: "Kotlin", category: "Linguagens de Programação" },
        { name: "Django", category: "Frameworks / Bibliotecas" },
        { name: "SQL Server", category: "Banco de Dados Relacional" },
        { name: "Swift", category: "Linguagens de Programação" },
        { name: "PHP", category: "Linguagens de Programação" },
        { name: "Ruby", category: "Linguagens de Programação" },
        { name: "C++", category: "Linguagens de Programação" },
        { name: "Scala", category: "Linguagens de Programação" },
        { name: "Elixir", category: "Linguagens de Programação" },
        { name: "Express.js", category: "Frameworks / Bibliotecas" },
        { name: "Laravel", category: "Frameworks / Bibliotecas" },
        { name: "Flask", category: "Frameworks / Bibliotecas" },
        { name: "Bootstrap", category: "Frameworks / Bibliotecas" },
        { name: "SQLite", category: "Banco de Dados Relacional" },
        { name: "MariaDB", category: "Banco de Dados Relacional" },
        { name: "CouchDB", category: "Banco de Dados Não Relacional" },
        { name: "Neo4j", category: "Banco de Dados Não Relacional" },
        { name: "Elasticsearch", category: "Banco de Dados Não Relacional" }
    ]
};

let score = 100;
let currentLevel = '';


let audioContext;
function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playBeep(frequency, duration = 0.2, volume = 0.3) {
    initAudio();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}


function playSound(type) {
    if (type === 'correct') {
        playBeep(800, 0.3, 0.4);
    } else if (type === 'incorrect') {
        playBeep(200, 0.5, 0.4); 
    }
}

function startGame(level) {
    currentLevel = level;
    document.getElementById('game-area').style.display = 'block';
    document.getElementById('level-selection').style.display = 'none';
    

    const itemsContainer = document.getElementById('items-container');
    itemsContainer.innerHTML = '';
  
    clearDroppedItems();
    
   
    gameData[level].forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'item';
        itemElement.draggable = true;
        itemElement.dataset.name = item.name;
        itemElement.dataset.category = item.category;
        
        
        const icon = document.createElement('i');
        if (item.category === "Linguagens de Programação") {
            icon.className = "fas fa-code";
        } else if (item.category === "Frameworks / Bibliotecas") {
            icon.className = "fas fa-cubes";
        } else if (item.category === "Banco de Dados Relacional") {
            icon.className = "fas fa-database";
        } else {
            icon.className = "fas fa-server";
        }
      
        const nameSpan = document.createElement('span');
        nameSpan.textContent = item.name;
        
        itemElement.appendChild(icon);
        itemElement.appendChild(nameSpan);
        itemsContainer.appendChild(itemElement);
    });
    
    setupDragAndDrop();
    updateScore(100);
}

function goBackToLevelSelection() {
    document.getElementById('level-selection').style.display = 'block';
    document.getElementById('game-area').style.display = 'none';
    resetDropZones();
    clearDroppedItems();
}

function setupDragAndDrop() {
    const items = document.querySelectorAll('.item');
    const dropZones = document.querySelectorAll('.drop-zone');
    
    items.forEach(item => {
        item.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('text/plain', this.dataset.name);
            setTimeout(() => {
                item.classList.add('dragging');
            }, 0);
        });
        
        item.addEventListener('dragend', function() {
            item.classList.remove('dragging');
        });
    });
    
    dropZones.forEach(zone => {
        zone.addEventListener('dragover', function(e) {
            e.preventDefault();
            zone.classList.add('over');
        });
        
        zone.addEventListener('dragleave', function() {
            zone.classList.remove('over');
        });
        
        zone.addEventListener('drop', function(e) {
            e.preventDefault();
            zone.classList.remove('over');
            
            const itemName = e.dataTransfer.getData('text/plain');
            const correctCategory = zone.dataset.category;
            
        
            const correctItem = gameData[currentLevel].find(item => 
                item.name === itemName && item.category === correctCategory
            );
            
            if (correctItem) {
                zone.classList.add('correct');
                updateScore(score + 10);
           
                playSound('correct');
                
                addDroppedItem(zone, itemName, correctItem.category);
            
                const items = document.querySelectorAll('.item');
                items.forEach(item => {
                    if (item.dataset.name === itemName) {
                        item.style.display = 'none';
                    }
                });
                
                setTimeout(() => {
                    zone.classList.remove('correct');
                    checkGameCompletion();
                }, 1000);
            } else {
                zone.classList.add('incorrect');
                updateScore(score - 5);
                
               
                playSound('incorrect');
                
                setTimeout(() => {
                    zone.classList.remove('incorrect');
                }, 1000);
            }
        });
    });
}


function addDroppedItem(zone, itemName, category) {
    const droppedItemsContainer = zone.querySelector('.dropped-items');
    const droppedItem = document.createElement('div');
    droppedItem.className = 'dropped-item';
    
    const icon = document.createElement('i');
    if (category === "Linguagens de Programação") {
        icon.className = "fas fa-code";
    } else if (category === "Frameworks / Bibliotecas") {
        icon.className = "fas fa-cubes";
    } else if (category === "Banco de Dados Relacional") {
        icon.className = "fas fa-database";
    } else {
        icon.className = "fas fa-server";
    }
    

    const nameSpan = document.createElement('span');
    nameSpan.textContent = itemName;
    
    droppedItem.appendChild(icon);
    droppedItem.appendChild(nameSpan);
    droppedItemsContainer.appendChild(droppedItem);
}


function clearDroppedItems() {
    const droppedContainers = document.querySelectorAll('.dropped-items');
    droppedContainers.forEach(container => {
        container.innerHTML = '';
    });
}

function updateScore(newScore) {
    score = newScore;
    document.getElementById('score').textContent = `Pontuação: ${score}`;
}

function checkGameCompletion() {
    const remainingItems = document.querySelectorAll('.item:not([style*="display: none"])');
    if (remainingItems.length === 0) {
        setTimeout(() => {
            Swal.fire({
                title: 'Parabéns!',
                text: `Você completou o nível ${currentLevel} com ${score} pontos!`,
                icon: 'success',
                confirmButtonText: 'Voltar para Seleção de Nível'
            }).then(() => {
                goBackToLevelSelection();
            });
        }, 500);
    }
}

function resetDropZones() {
    const dropZones = document.querySelectorAll('.drop-zone');
    dropZones.forEach(zone => {
        zone.classList.remove('correct', 'incorrect', 'over');
    });
}