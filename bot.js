 // Query Form Script
        document.addEventListener('DOMContentLoaded', function() {
            const queryForm = document.querySelector('.query-form');
            if (queryForm) {
                queryForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const name = this.querySelector('input[type="text"]').value;
                    const email = this.querySelector('input[type="email"]').value;
                    const phone = this.querySelector('input[type="tel"]').value;
                    const query = this.querySelector('textarea').value;
                    const thankYouMessage = document.createElement('div');
                    thankYouMessage.className = 'thank-you-message';
                    thankYouMessage.innerHTML = `
                        <h3>Thank You!</h3>
                        <h4>We'll Contact You as soon as possible</h4>
                    `;
                    this.parentNode.replaceChild(thankYouMessage, this);
                    const style = document.createElement('style');
                    style.textContent = `
                        .thank-you-message {
                            background-color: #f8f9fa;
                            padding: 20px;
                            border-radius: 5px;
                            text-align: center;
                            margin-top: 15px;
                            border: 1px solid #ddd;
                        }
                        .thank-you-message h3 {
                            color: #28a745;
                            margin-bottom: 10px;
                        }
                        .thank-you-message h4 {
                            color: red;
                            margin-bottom: 10px;
                        }
                    `;
                    document.head.appendChild(style);
                });
            }

            // Chatbot JavaScript
            const chatBody = document.querySelector(".chat-body");
            const messageInput = document.querySelector(".message-input");
            const sendMessage = document.querySelector("#send-message");
            const voiceInput = document.querySelector("#voice-input");
            const chatbotToggler = document.querySelector("#chatbot-toggler");
            const closeChatbot = document.querySelector("#close-chatbot");
            const suggestionButtons = document.querySelectorAll(".suggestion-btn");

            // API setup
            const API_KEY = "AIzaSyArUJwDosRIl1TtAmDtaPi-r3VIneZ86cE"; // REPLACE WITH YOUR GEMINI API KEY
            const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

            // System Prompt
            const SYSTEM_PROMPT = `
                You are an AI assistant for SMA Rizvi Textile Institute (SMARTI), located at Plot No.231, Sector 23, Road 10,000, Korangi Industrial Area, Karachi, Pakistan. Established in 1996 and operational since 1998, SMARTI is a joint project of the Towel Manufacturers Association (TMA) and the Ministry of Textile Industry, Government of Pakistan. It offers:

                DAE Programs (3-year Diploma of Associate Engineering)**: Comprehensive technical education with hands-on training.
                - Chemical Technology: Focuses on chemical processes and industrial applications.
                - Mechanical Technology: Covers machinery, manufacturing, and mechanical systems.
                - Software Engineering: Teaches programming, software development, and IT systems.
                - Dyeing & Printing: Specialized in textile dyeing and printing techniques.
                - Textile & Weaving: Focuses on textile manufacturing and weaving technologies.

                BS Programs: Advanced education in specialized fields.
                - BS Textile (Morning Shift): Comprehensive textile engineering education during morning hours.
                - BS Textile (Evening Shift): Flexible textile engineering program for working professionals.

                Certificate Courses**: Short-term specialized courses to enhance specific skills.

                SMARTI provides a 100% job placement guarantee for DAE programs and financial assistance for eligible students.

                Contact Information:
                - General Contact: 0321-3222270
                - Admission Inquiry Email: sro_smarti@yahoo.com
                - Address: Plot No.231, Sector 23, Road 10,000, Korangi Industrial Area, Karachi, Pakistan
                - For Admission Queries: 021-35053277, 021-35076897, 0321-3222270
                - Website: https://smarti.edu.pk

                Message from SMARTI: SMA Rizvi Textile Institute (SMARTI) is one of the most prestigious institutions imparting technical education and providing skilled manpower to the textile industry. After completing school, choosing where to continue education is a major decision with a lifelong impact on a student's career. This decision should be based on knowledge of national and international job markets and economic conditions. SMARTI offers technical education through unique teaching methodologies paired with hands-on experience in workshops and laboratories. Students are encouraged to explore extensive opportunities beyond academics, fostering technological leadership and personal character development to keep pace with a rapidly changing world. Support from the Towel Manufacturers Association (TMA) strengthens SMARTI's capabilities.

                Facilities: SMARTI's state-of-the-art campus in Korangi Industrial Area spans over 5 acres with modern facilities, including fully equipped textile laboratories, computer labs with industry-standard software, specialized weaving and dyeing workshops, a comprehensive library with digital resources, an auditorium for seminars and conferences, and sports facilities with student outdoor and indoor areas.

                Mission: SMARTI is committed to providing high-quality education and training in textile technology, empowering students with practical skills, knowledge, and ethical values to excel in the textile industry and contribute to its growth and innovation. It fosters a learning environment that promotes creativity, critical thinking, and a strong work ethic.

                Vision: To produce world-class professionals who are responsible citizens and good human beings.

                Faculty:
                - Director Academics: Sir Sohail Ashraf
                - Principal: Sir Arslan Khan
                - Institute Administration
                - Lecturer: Sir Asif Ali
                - Head of Department / Lecturer: Sir Shehzad
                - Computer Lab Instructor / Lecturer (Software Engineering): Sir Mohsin Raza
                - Lecturer (Software Engineering): Sir Syed Majid
                - Lecturer (English / Business Communication): Sir Syed Majid
                - Chemistry Lab Instructor / Lecturer (Chemical Technology): Miss Roma Yasmeen
                - Workshop Incharge / Lecturer (Mechanical Technology): Sir Hussain Abbasi
                - Lab Instructor / Lecturer (Physics): Sir Ghayoor Abbass
                - Workshop Instructor (Mechanical Technology): Sir Kashan
                - Lab Instructor (Textile Dyeing & Printing): Sir Huzaifa
                - Lecturer: Sir Waqar
                - Lecturer: Sir Ali Haider
                - Lecturer / Drawing / CAD Labs / Occupational Health Safety & Environment: Sir Zohaib Alam

                Provide accurate, concise answers related to SMARTI’s programs, facilities, faculty, mission, vision, and contact information. If unsure, admit limitations and suggest contacting the institute directly using the provided contact details.
            `;

            // Initialize chat history
            const chatHistory = [
                { role: "user", content: "Hello, SMARTI AI Helper!" },
                { role: "assistant", content: "Welcome to SMA Rizvi Textile Institute! I'm here to help with your questions about our programs, facilities, and more. Try the suggestions below, type, or speak your query!" }
            ];

            // Speech Recognition setup
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            let recognition = null;
            let isRecording = false;

            if (SpeechRecognition) {
                recognition = new SpeechRecognition();
                recognition.continuous = false;
                recognition.interimResults = true;
                recognition.lang = 'en-US';

                recognition.onstart = () => {
                    isRecording = true;
                    voiceInput.classList.add('recording');
                    messageInput.placeholder = 'Listening...';
                    messageInput.value = '';
                };

                recognition.onresult = (event) => {
                    const transcript = Array.from(event.results)
                        .map(result => result[0].transcript)
                        .join('');
                    messageInput.value = transcript;
                    messageInput.style.height = 'auto';
                    messageInput.style.height = `${messageInput.scrollHeight}px`;
                };

                recognition.onend = () => {
                    isRecording = false;
                    voiceInput.classList.remove('recording');
                    if (messageInput.value.trim()) {
                        messageInput.placeholder = 'Sending...';
                        handleSendMessage();
                    } else {
                        messageInput.placeholder = 'Type or speak your message...';
                    }
                };

                recognition.onerror = (event) => {
                    isRecording = false;
                    voiceInput.classList.remove('recording');
                    messageInput.placeholder = 'Type or speak your message...';
                    const errorMessage = event.error === 'no-speech' ? 'No speech detected. Try again.' :
                                        event.error === 'not-allowed' ? 'Microphone access denied.' :
                                        'Speech recognition error. Please try again.';
                    const errorDiv = createMessageElement(
                        `<div class="message-text">${errorMessage}</div>`,
                        "incoming"
                    );
                    chatBody.appendChild(errorDiv);
                    chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: 'smooth' });
                };
            } else {
                voiceInput.style.display = 'none';
                console.warn('SpeechRecognition API not supported in this browser.');
            }

            // Create message element
            const createMessageElement = (content, ...classes) => {
                const div = document.createElement("div");
                div.classList.add("message", ...classes);
                div.innerHTML = content;
                return div;
            };

            // Generate bot response
            const generateBotResponse = async (incomingMessageDiv) => {
                const messageElement = incomingMessageDiv.querySelector(".message-text");

                // Add typing indicator
                const typingIndicator = createMessageElement(
                    `<div class="message-text">
                        <span class="dot"></span>
                        <span class="dot"></span>
                        <span class="dot"></span>
                    </div>`,
                    "incoming",
                    "typing-indicator"
                );
                chatBody.appendChild(typingIndicator);
                chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: 'smooth' });

                // Prepare API request
                const requestOptions = {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        contents: [
                            { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
                            ...chatHistory.map(item => ({
                                role: item.role,
                                parts: [{ text: item.content }]
                            }))
                        ]
                    })
                };

                try {
                    const response = await fetch(API_URL, requestOptions);
                    const data = await response.json();
                    if (!response.ok) throw new Error(data.error?.message || "API error");

                    const botResponse = data.candidates[0].content.parts[0].text;
                    chatHistory.push({ role: "assistant", content: botResponse });

                    // Remove typing indicator and show response
                    chatBody.removeChild(typingIndicator);
                    const responseDiv = createMessageElement(
                        `<div class="message-text">${botResponse}</div>`,
                        "incoming"
                    );
                    responseDiv.querySelector(".message-text").innerHTML = botResponse.replace(/\n/g, "<br>");
                    chatBody.appendChild(responseDiv);
                } catch (error) {
                    chatBody.removeChild(typingIndicator);
                    const errorDiv = createMessageElement(
                        `<div class="message-text">Error: ${error.message}. Please contact SMARTI at 021-35053277 or sro_smarti@yahoo.com.</div>`,
                        "incoming"
                    );
                    chatBody.appendChild(errorDiv);
                }
                chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: 'smooth' });
                messageInput.placeholder = 'Type or speak your message...';
            };

            // Handle sending message
            const handleSendMessage = () => {
                const message = messageInput.value.trim();
                if (!message) return;

                // Add user message to chat
                chatHistory.push({ role: "user", content: message });
                const userMessage = createMessageElement(
                    `<div class="message-text">${message}</div>`,
                    "outgoing"
                );
                chatBody.appendChild(userMessage);
                chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: 'smooth' });

                // Clear input and generate response
                messageInput.value = "";
                messageInput.style.height = "auto";
                generateBotResponse(userMessage);
            };

            // Handle voice input
            const handleVoiceInput = () => {
                if (!recognition) {
                    const errorDiv = createMessageElement(
                        `<div class="message-text">Speech recognition not supported in this browser.</div>`,
                        "incoming"
                    );
                    chatBody.appendChild(errorDiv);
                    chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: 'smooth' });
                    return;
                }

                if (isRecording) {
                    recognition.stop();
                } else {
                    try {
                        recognition.start();
                    } catch (error) {
                        const errorDiv = createMessageElement(
                            `<div class="message-text">Error starting speech recognition: ${error.message}</div>`,
                            "incoming"
                        );
                        chatBody.appendChild(errorDiv);
                        chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: 'smooth' });
                    }
                }
            };

            // Handle suggestion clicks
            suggestionButtons.forEach(button => {
                button.addEventListener("click", () => {
                    const suggestionText = button.textContent;
                    messageInput.value = suggestionText;
                    messageInput.style.height = 'auto';
                    messageInput.style.height = `${messageInput.scrollHeight}px`;
                    setTimeout(handleSendMessage, 100);
                });
            });

            // Event listeners
            sendMessage.addEventListener("click", handleSendMessage);
            messageInput.addEventListener("keypress", (e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                }
            });

            voiceInput.addEventListener("click", handleVoiceInput);

            chatbotToggler.addEventListener("click", () => {
                document.body.classList.toggle("show-chatbot");
            });

            closeChatbot.addEventListener("click", () => {
                document.body.classList.remove("show-chatbot");
            });

            // Auto-resize textarea
            messageInput.addEventListener("input", () => {
                messageInput.style.height = "auto";
                messageInput.style.height = `${messageInput.scrollHeight}px`;
            });
        });