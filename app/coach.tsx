import React,{useState}from'react';import{ScrollView,Text,TextInput,Pressable,View}from'react-native';import{styles,colors}from'./index';
const starters=['Introduce yourself.','What do you do every day?','Order a coffee.','Ask for directions.','Tell me about yesterday.'];export default function Coach(){const [input,setInput]=useState('');const [messages,setMessages]=useState<any[]>([{role:'coach',text:'Hello! I am your English practice coach. 😊

Let’s use simple A1–A2 English. Choose a topic or write a sentence. I will give a short model and a practice question.'}]);const reply=(s:string)=>{const lower=s.toLowerCase();let r='Good try! Here is a simple model: “I think it is good.” Try to make one short sentence about your life.

Practice: Can you say it in English?';if(lower.includes('introduc')||lower.includes('name'))r='Model: “Hello! My name is ___. I am from Türkiye. I live in ___. I am a teacher.”

Your turn: What is your name and where are you from?';else if(lower.includes('coffee')||lower.includes('café')||lower.includes('restaurant'))r='Model: “I would like a coffee, please.” “Can I have the menu?”

Role-play: I am the waiter. What would you like?';else if(lower.includes('direction')||lower.includes('city'))r='Model: “Excuse me. Where is the station?” “Turn left, please.”

Role-play: Ask me how to get to the museum.';else if(lower.includes('yesterday')||lower.includes('past'))r='Model: “Yesterday, I went to work. I had lunch. I came home.”

Your turn: What did you do yesterday?';else if(lower.includes('routine')||lower.includes('day'))r='Model: “I wake up at seven. I have breakfast. I go to work.”

Your turn: What do you do in the morning?';else if(lower.includes('help')||lower.includes('mistake'))r='Of course! Keep your sentence short.

Useful phrase: “Could you say that again, please?”

Write one sentence and I will give a simple correction and a better version.';return r;};const send=(s=input)=>{if(!s.trim())return;setMessages(m=>[...m,{role:'you',text:s},{role:'coach',text:reply(s)}]);setInput('')};return <ScrollView style={styles.screen} contentContainerStyle={{padding:18}}><Text style={styles.h2}>🤖 English Coach</Text><Text style={styles.body}>A1–A2 seviyesinde kısa, basit ve yönlendirmeli çalışma. Bu sürüm yerel örnek koçluk akışıdır; gerçek AI API bağlantısı henüz yapılmadı.</Text>{starters.map(s=><Pressable key={s} onPress={()=>send(s)} style={{background:'#EDE9FE',padding:10,borderRadius:12,marginTop:7}}><Text style={{color:colors.purple,fontWeight:'700'}}>{s}</Text></Pressable>)}<View style={{marginTop:14,gap:10}}>{messages.map((m,i)=><View key={i} style={{alignSelf:m.role==='you'?'flex-end':'flex-start',maxWidth:'90%',background:m.role==='you'?'#6D28D9':'white',padding:14,borderRadius:16}}><Text style={{color:m.role==='you'?'white':colors.ink,lineHeight:23}}>{m.text}</Text></View>)}</View><TextInput value={input} onChangeText={setInput} placeholder="Write in English..." multiline style={{background:'white',padding:14,borderRadius:12,marginTop:14,color:colors.ink}}/><Pressable style={styles.btn} onPress={()=>send()}><Text style={styles.btnText}>Gönder / Pratik yap</Text></Pressable><Text style={styles.small}>Gerçek AI öğretmen, kişisel düzeltme ve konuşma analizi için sunucu tarafında güvenli AI API entegrasyonu gerekir. API anahtarı mobil/web koduna konmamalıdır.</Text></ScrollView>}
