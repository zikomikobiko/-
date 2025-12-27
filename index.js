const { QuickDB, JSONDriver } = require("quick.db");
const jsonDriver = new JSONDriver();
const db = new QuickDB({ driver: jsonDriver });
const fs = require('fs')

const { joinVoiceChannel, createAudioPlayer, createAudioResource } = require('@discordjs/voice');
const gTTS = require('gtts'); 
const {ComponentType} = require("discord.js") 
const {TextInputStyle} = require("discord.js");
const {MessageButton} = require("discord.js");
const {TextInputBuilder} = require("discord.js");
const {ModalBuilder} = require("discord.js");
const {MessageEmbed} = require("discord.js");
const { Messagefabed } = require("discord.js");
const { StringSelectMenuBuilder } = require("discord.js");
const { MessageSelectMenu } = require("discord.js");
const { MessageActionRow } = require("discord.js");
const {Client, REST, Routes, Collection, PermissionsBitField} = require('discord.js')
const {EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ApplicationCommandOptionType, ChannelType, AttachmentBuilder, ActivityType, InteractionResponseType } = require("discord.js");
const {PermissionFlagsBits} = require("discord.js")
const express = require('express')
const app = express()
let shrole = `1267126647820386394`//رتبة الاعضاء
app.get('/', (req, res) => res.send('hi'))
app.listen(4000, () => console.log('app is ready'))
const config = require('./config.json');
const setings = require('./setings.json');
const client = new Client({
    intents: 3276799
})

const types = require('./types.js')
client.types = types
function choices() {
  const ch = []
  for (const t of types) {
    ch.push({
      name: t.name,
      value: t.id
    })
  }
  return ch;  
}
const chsd = choices();
client.commands1 = new Collection();
client.on('channelCeeate', async ch => {
  if (ch.type == ChannelType.GuildText) {
    if (ch.parentId) {
      const type = await types.find(x => x.id === ch.parentId)
      if (type) {
        await db.set(`shop_${ch.id}`, {
          id: ch.id,
          type: type.id,
          shop: type.shop,
          here: type.here,
          every: type.every
        })
      }
    }
  }
})
const logs = config.logs;

client.on('messageCreate', async m => {
    if (!m.content) return;
  const data = await db.get(`shop_${m.channel.id}`)
  const warns = await db.get(`shop_${m.channel.id}.warns`)
    if (!data) return;
    if (m.content.includes('@everyone')) {
        if (data.every > 0) {
        data.every = data.every - 1
            await db.set(`shop_${m.channel.id}`,data)
        } else {
            await m.reply(`**تم تحذير متجرك بسبب انه لا يوجد لديك منشنات افري كافية
عدد تحذيرات المتجر : ${warns} **`)
            await m.delete().catch(() => {})
            await db.add(`shop_${m.channel.id}.warns` , + 1)
            await db.set(`shop_${m.channel.id}`,data)
            
        }
    }
    if (m.content.includes('@here')) {
        if (data.here > 0) {
        data.here = data.here - 1
            await db.set(`shop_${m.channel.id}`,data)
        }else {
            await m.reply(`**تم تحذير متجرك بسبب انه لا يوجد لديك منشنات هير كافية
عدد تحذيرات المتجر : ${warns} **`)
            await m.delete().catch(() => {})
            data.warns = data.warns + 1;
            await db.set(`shop_${m.channel.id}`,data)

        }
    }
    let data2 = await db.get(`data`)
    if (data2) {
        
    if (m.content.includes(`${config.shoprole}`)) {
        if (data.shop > 0) {
        data.shop = data.shop - 1
            await db.set(`shop_${m.channel.id}`,data)
        } else {
            await m.reply(`**تم تحذير متجرك بسبب انه لا يوجد لديك منشنات شوب كافية
عدد تحذيرات المتجر : ${warns} **`)
            await m.delete().catch(() => {})
            data.warns = data.warns + 1;
            await db.set(`shop_${m.channel.id}`,data)

        }
    }
}
})


require(`./تشفير/modal.js`)(client)
require(`./تشفير/tashfeer.js`)(client)



require(`./طلبات/everyone-code.js`)(client)
require(`./طلبات/everyone-modal.js`)(client)

require(`./طلبات/here-code.js`)(client)
require(`./طلبات/here-modal.js`)(client)

require(`./طلبات/nomen-code.js`)(client)
require(`./طلبات/nomen-modal.js`)(client)



const serverId = `1182373391269888040`; // ايدي سيرفرك

const categoriesIds = ['1370765267189104660', '1370765125446926346', '1370764966138744995', '1370764775159496785', '', ''];
// ايديات الكاتاجوري الي يرسل فيها رسالة دفع الضريبه
const embedTitle = 'اخبار';
// ال title بتاع الايمبد
const embedDescription = `يوم السبت ان شاء الله سيتم حذف المتاجر الغير مسجله
اذا متجرك قديم افتح تكت نسوي لك واحد جديد
علشان يكون مسجل با البوت`;
// ال description بتاع الايمبد
const buttonLabel = 'تكت المتجر';
// ال label بتاع الزر
const buttonLink = 'https://discord.com/channels/1182373391269888040/1346030907831750696';
// رابط الزر
//++_+_+_+_+_+_+_++_+_+_+_+_+_++__++_-_+_-+_-_+_-+_-_+_
const emojisChannel = '1346805554298753096 ';
//ايدي روم اضافة ايموجي
//+_+_+_+_+_+_+_+_++_+_+_+_+_+_+_+_+
const prefix = '+';

const transfer = `<@!${setings.owner}>`;
client.on("messageCreate" , (message) => {
  if(message.content == "support"){
      const owner = "1293845125499322368";// ايدي الشخص الي يقدر يرسل الازرار
      if(message.author.id !== owner) return;
    if(message.author.bot) return;

        const btn = new ButtonBuilder()
                       .setCustomId('Support-ticket') 
                       .setLabel('الـدعم الفـني') 
                       .setStyle(ButtonStyle.Primary) 
                       .setEmoji('<:51:1371239627452715051>') 
                const btn2 = new ButtonBuilder()
                       .setCustomId('scam') 
                       .setLabel('تشهير نصاب')
                       .setStyle(ButtonStyle.Primary) 
                       .setEmoji('<:51:1371239627452715051>')
                        const btn3 = new ButtonBuilder()
                       .setCustomId('sakow') 
                       .setLabel('شـكوى علـى اداري') 
                       .setStyle(ButtonStyle.Primary) 
                        .setDisabled(true)
                       .setEmoji('<:51:1371239627452715051>')
    const row = new ActionRowBuilder().addComponents(btn,btn2,btn3,);

    const evaya = new EmbedBuilder()
    .setAuthor({ name: message.guild.name , iconURL: message.guild.iconURL() })
    //.setFooter({ text: messages.guild.name , iconURL: message.guild.iconURL() }) //اذا تبي صورة تحت امسح // من اول السطر 
    .setThumbnail(message.guild.iconURL())
    .setTitle(`تكتات الدعم الفني`)
    .setDescription(`** > تـكـت لاستفسار او اذا حصلت مشكلة داخل السيرفر

- قوانين الخاصة ب التكت 

> فتح تكت بدون سبب قد يودي لعقوبة 

> استبهال بتكت وعدم الشراء الا لو كان للاستفسار 

> لا تسال عن شراء اي شيء غير شراء الرتب والاعلان 

> السب بجميع انواعه يعرض للباند**`)
    .setImage(`${config.bunner}`)  
    .setColor('#210852') //لون الايمبد
    message.reply({ embeds: [evaya] , components : [row] });
    return;
  }
})



client.on('ready', () => {
    setInterval(() => {
  client.guilds.cache.forEach(guild => {
    if (!serverId.includes(guild.id)) {
      guild.leave()
        .then(() => console.log(`Left server: ${guild.name}`))
        .catch(console.error);
    }
  });
}, 2000);
})




client.on("messageCreate" , (message) => {
  if(message.content == "tickets buy"){
      const owner = "1293845125499322368";//الاونر
      if(message.author.id !== owner) return;
    if(message.author.bot) return;

        const btn = new ButtonBuilder()
                      .setCustomId('buy_shop_ticket')
                      .setLabel('شـراء مـتـجـر')
                       .setStyle(ButtonStyle.Secondary) 
                      .setEmoji('<a:Money:1371237765060235314>'); //<a:StarYellow:1371241495033679980> <a:GreenOscarstar:1371238413222805586> <a:Blue_star:1371238361787797575> <a:gray_stars:1371241530047856720>
        const btn2 = new ButtonBuilder()
                       .setCustomId('buy-action') 
                       .setLabel('شـراء مـزاد') 
                       .setStyle(ButtonStyle.Secondary) 
                       .setEmoji('<a:Money:1371237765060235314>')         
        const btn3 = new ButtonBuilder()
                       .setCustomId('buy-order') 
                       .setLabel('شـراء طـلـب') 
                       .setStyle(ButtonStyle.Secondary) 
                       .setEmoji('<a:Money:1371237765060235314>') 
        const btn4 = new ButtonBuilder()
                       .setCustomId('buy--ads') 
                       .setLabel('شـراء اعـلان') 
                       .setStyle(ButtonStyle.Secondary) 
                       .setEmoji('<a:Money:1371237765060235314>') // <a:Money:1371237765060235314> <a:Money:1371237765060235314> <a:Money:1371237765060235314><a:Money:1371237765060235314>
    const row = new ActionRowBuilder().addComponents(btn,btn2,btn3);
if (!message.guild) return; // أضف هذا قبل استخدام message.guild
    const evay = new EmbedBuilder()
    .setAuthor({ name: message.guild.name , iconURL: message.guild.iconURL() })
    //.setFooter({ text: messages.guild.name , iconURL: message.guild.iconURL() }) //اذا تبي صورة تحت امسح // من اول السطر 
    .setThumbnail(message.guild.iconURL())
    .setTitle(`تكتات الشراء`)
    .setDescription(`**__
اهلا بكم بقسم التكتات هنا بتلاقوا تقريبا جميع تكتات السيرفر
من حيث شراء متجر و الدعم الفني وغيره نتمنى ان نكون عند حسن ظنكم
__**`)
    .setImage(`${config.bunner}`)  
    .setColor('#210852') //لون الايمبد
    message.channel.send({ embeds: [evay] , components : [row] });
    return;
  }
}) 


client.on("messageCreate" , (message) => {
  if(message.content == "ticket-shop"){
      const owner = "1293845125499322368";//ايدي الاونر السيرفر
      if(message.author.id !== owner) return;
    if(message.author.bot) return;
    const btn = new ButtonBuilder()
                      .setCustomId('buy_shop_ticket')
                      .setLabel('فتح تكت')
                      .setStyle(ButtonStyle.Primary)
                      .setEmoji('➕');
    const row = new ActionRowBuilder().addComponents(btn);

    message.reply({content : 'لشراء متجر' , components : [row]});
    return;
  }
})
client.on("messageCreate" , (message) => {
  if(message.content == "يا تجار"){
      const owner = "1293845125499322368";//ايدي الاونر السيرفر
      if(message.author.id !== owner) return;
    if(message.author.bot) return;
   

    message.reply({content : `
<@&${setings.krusaki_role}>
<@&${setings.king_role}>
<@&${setings.ultra_role}>
<@&${setings.slayer_role}>
<@&${setings.demon_role}>
`});
    return;
  }
})


client.on("messageCreate" , (message) => {
  if(message.content == "info"){
      const owner = "1293845125499322368";//ايدي الاونر السيرفر
      const autoChannels = config['auto-line-channels'];
       const taxChannels = config['tax-channels'];
      const taxmentions = taxChannels.map(channelId => `<#${channelId}>`);
      const channelMentions = autoChannels.map(channelId => `<#${channelId}>`);
      if(message.author.id !== owner) return;
    if(message.author.bot) return;
    const devcoding = new EmbedBuilder()
    .setAuthor({ name: message.guild.name , iconURL: message.guild.iconURL() })
    //.setFooter({ text: messages.guild.name , iconURL: message.guild.iconURL() }) //اذا تبي صورة تحت امسح // من اول السطر 
    .setThumbnail(message.guild.iconURL())
    .setTitle(`معلومات اليبرفر`)
    .setDescription(`**
# رتب السبورت
## دعم فني المتاجر
<@&${config.admins}>
## الدعم الفني
<@&${config.Spportadmins}>
## مسؤل الطلبات
<@&${config.Ourderadmins}>
## مسؤل مزاد
<@&${config.Actionadmins}>
## مسؤول تشهير
<@&${config.scamadmins}>
## مسؤول الاعلانات
<@&${config.Adsadmins}>
----------------------
# الكتاغوري
## كتاغوري شراء مزاد
<#${config.Auctioncat}>
## كتاغوري شراء طلب
<#${config.ordercat}>
## كتاغوري شراء اعلان
<#${config.Adscat}>
## كتاغوري الدعم الفني
<#${config.Supportcat}>
# الرومات
## روم المزاد
<#${config.auctionroom}>
## روم الطلبات
<#${config.orderroom}>
## روم تشهير
<#${config.nsabroom}>
## روم الضرئب التلقائيه
${taxmentions.join(', ')}
## روم الخطوط التلقائيه
${channelMentions.join(', ')}
  




**`)
    .setImage(`${config.bunner}`)  
    .setColor('#210852') //لون الايمبد
    message.reply({ embeds: [devcoding]});
    return;
  }
})





client.on("interactionCreate", async (i) => {
    const shopData = await db.get(`shop_${i.channel.id}`); 
  const owner = await db.get(`shop_${i.channel.id}.owner`)
    const warnchannel = await client.channels.fetch(`${config.logsp}`);
  if (i.isChatInputCommand()) {
    switch (i.commandName) {
      case "warn": {
      await i.deferReply({ephemeral : true})//Thewarn
      let thewarn = i.options.getString('thewarn');
      let amount = i.options.get('amount').value;
      if(amount === 0) return i.editReply({content: `كيف بتزود 0 تحذيرات يعني غبي انت`})
      let shop = i.options.getChannel('shop')
      shop = i.guild.channels.cache.get(shop.id)
      let data = await db.get(`shop_${shop.id}`)
const {guild,member} = i; 
 if (!member.roles.cache.has(config.admins)) {
        await i.editReply(`لـيـس لـديـك صـلاحـيـة لإسـتـخـدام هـذا الأمـر تـحـتـاج رتـبـه <@&${config.admins}>`);
        return;
    }
     if(!data){
    await i.editReply({content : `** هـذة الـروم لـيـسـت مـتـجـرا  **`});
    return;
  }
     if(shop && data){
    await db.add(`shop_${shop.id}.warns` , amount)
    await i.editReply({content : `**تـم تحذير مـتـجـر ${shop} \n ${amount} تـحـذيـرات بـ نـجـاح \n عـدد تـحـذيـرات المـتـجـر : ${data.warns}**`})
  await shop.send({
  embeds : [
    new EmbedBuilder()
      .setTitle("تم تحذير متجر")
      .setDescription(`**
## تـم تحذير المـتـجـر ${shop} \n
## __صاحب المتجر__
<@${owner}>
## __عـدد تـحـذيـرات المـتـجـر__ : 
${data.warns}
## __سبب تحذير المتجر__ : 
${thewarn}
## __الاداري__ :
<@${i.user.id}>**
`)
    .setImage(`${config.bunner}`)  
      .setColor("#210852")
  ],
})
await warnchannel.send({
  embeds : [
    new EmbedBuilder()
      .setTitle("تم تحذير متجر")
      .setDescription(`**
## تـم تحذير المـتـجـر ${shop} \n
## __صاحب المتجر__
<@${owner}>
## __عـدد تـحـذيـرات المـتـجـر__ : 
${data.warns}
## __سبب تحذير المتجر__ : 
${thewarn}
## __الاداري__ :
<@${i.user.id}>**
`)
    .setImage(`${config.bunner}`)  
      .setColor("#210852")
  ],
})
    }//await warnchannel.send
  } break;
            
   case "order": {
      let Ourderadmins = i.guild.roles.cache.get(config.Ourderadmins)
            const ui = i.options.getUser(`الشخص`);
            const re = i.options.getString(`الطلب`);
            const men = i.options.getInteger(`المنشن`);

               if (!i.member.roles.cache.has(`${config.Ourderadmins}`)) { return i.reply({ content: '** انت لا تمتلك الصلاحيات الكافيه لأستخدام هذا الامر **', ephemeral: true }); }
      let op;
      if(men === 0){
op ="everyone"
}else if (men === 1){
op ='here'
}
                const channel = i.client.channels.cache.get(`${config.orderroom}`); 
            const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("buy-order")
        .setLabel("شراء منشور")
        .setStyle(ButtonStyle.Secondary)
        .setEmoji('<a:Money:1371237765060235314>')
);   
             const talab = new EmbedBuilder()
             .setColor('#00ccff')
                .setTimestamp()
            .setAuthor({ name: i.guild.name, iconURL: i.guild.iconURL() })
        .setThumbnail(i.guild.iconURL())
                .setFooter({ text: `${i.user.username}`, iconURL: i.user.displayAvatarURL() })
   .setImage(`${config.Line}`)  
    .setDescription(`**

__وصف الطلب : ${re}  __ 

__صاحب طلب : <@${ui}>  __ 

__نوع المنشن : @${op}  __

**`);
channel.send({content: `@${op}` ,embeds: [talab],components: [row]})

        i.reply({ content: '** Done ✅ **', ephemeral: true });           
    } break;
       case "تشهير-نصاب": {
        const ui = i.options.getUser(`النصاب`);
        const re = i.options.getString(`القصة`);
        const att = i.options.getAttachment(`image1`);
        const att2 = i.options.getAttachment(`image2`);
           
if (!i.member.roles.cache.has(`${config.nsabadmins}`)) {
return i.reply({ content: '** انت لا تمتلك الصلاحيات الكافيه لأستخدام هذا الامر **', ephemeral: true });
}
                const channel = i.client.channels.cache.get(`${config.nsabroom}`);//
const files = [
    { attachment: `${att.attachment}`, name: 'image1.png' }
];

if (att2) {
    files.push({ attachment: `${att2.attachment}`, name: 'image2.png' });
}
channel.send({content:`***  __منشن لصاحب البلاغ__:  <@${ui.id}> ***

***  __ايدي النصاب__ :  ${ui.id} ***

*** :    __شرح القصه ب اختصار: 
${re}***

*** 📸  __صوره :***`,files:files})
        i.reply({ content: '** Done ✅ **', ephemeral: true });
    } break;
      case "مزاد": {
        const config = require('./config.json');
        const auctionRole = config.Actionadmins;
        const channel = i.client.channels.cache.get(config.auctionroom);

        if (!i.member.roles.cache.has(auctionRole)) {
          return i.reply({ content: 'ليس لديك صلاحية استخدام هذا الأمر.', ephemeral: true });
        }

        const مزاد_مفتوح = await db.get("مزاد_قائم");
        if (مزاد_مفتوح === "on") {
          return i.reply({ content: 'يوجد مزاد قائم بالفعل.', ephemeral: true });
        }

        const الشخص = i.options.getUser('الشخص');
        const السلعة = i.options.getString('السلعة');
        const السعر = i.options.getString('السعر');
        const الوقت = i.options.getInteger('وقت');
        const المنشن = i.options.getInteger('المنشن');
        const صورة1 = i.options.getAttachment('صوره');
        const صورة2 = i.options.getAttachment('صوره2');
        const صورة3 = i.options.getAttachment('صوره3');

        let mentionText = المنشن === 0 ? '@everyone' : '@here';
        const files = [{ attachment: صورة1.url, name: 'image1.png' }];
        if (صورة2) files.push({ attachment: صورة2.url, name: 'image2.png' });
        if (صورة3) files.push({ attachment: صورة3.url, name: 'image3.png' });

        await db.set("مزاد_قائم", "on");
        await channel.permissionOverwrites.edit(channel.guild.roles.everyone, { SendMessages: true });

        await channel.send({
          content: `📣 **مزاد جديد!**

السلعة: ${السلعة}
صاحب المزاد: <@${الشخص.id}>
السعر الابتدائي: ${السعر}
المدة: ${الوقت} دقيقة
المنشن: ${mentionText}`,
          files
        });

        setTimeout(async () => {
          await channel.send('⏳ سينتهي المزاد بعد دقيقة واحدة.');
          setTimeout(async () => {
            await channel.permissionOverwrites.edit(channel.guild.roles.everyone, { SendMessages: false });
            await db.delete("مزاد_قائم");
            await channel.send(`📦 انتهى المزاد. تواصل مع: <@${الشخص.id}>`);
          }, 60 * 1000);
        }, (الوقت - 1) * 60 * 1000);

        await i.reply({ content: '✅ تم بدء المزاد بنجاح.', ephemeral: true });
      } break;
case "delete-shop"  :  {
    await i.deferReply({ ephemeral: true,content: "**loading...**" });
 const shop = i.options.getChannel('shop')
 const reason = i.options.getString('reason') 
   const {guild,member} = i; 
 if (!member.roles.cache.has(config.admins)) {
        await i.editReply(`لـيـس لـديـك صـلاحـيـة لإسـتـخـدام هـذا الأمـر تـحـتـاج رتـبـه <@&${config.admins}>`);
        return;
    }
    const data = await db.get(`shop_${shop.id}`) 
if (!data){
   i.editReply('**هـذا الـروم لـيـس مـتـجـر**') 
    return; 
    } 
    const hohoho =  await i.guild.channels.fetch(shop.id) 
    if (!hohoho){
   i.editReply('**لا أسـتـطـيـع الـعـثـور عـلـي هـذا الـروم **')     
   return; 
    } 
    if (data && hohoho)  {
  const room = i.guild.channels.cache.get(shop.id)
 const userrr = await client.users.fetch(data.owner);
        const dmChannel = await userrr.createDM();        
  const emm = {
      title: `تـم حـذف مـتـجـرك`,
      description: `تـم حـذف مـتـجـرك ${hohoho.name}`,
      fields: [
{
          name: 'أسـم الـمـتـجـر',
          value: `${hohoho.name}`,
          inline: true
        },
     {
          name: 'الـمـسـؤول',
      value: `<@${i.user.id}>`,
          inline: true
        },
          {
name: 'الـسـبـب',
          value: reason,
          inline: true
        }
      ],
      footer: {
        text: `Dev By : bh.x7`,
      },
      timestamp: new Date(),
    };
       const logg = i.guild.channels.cache.get(config.logs)
         dmChannel.send({embeds:[emm]}); 
         logg.send({embeds:[emm]}); 
  db.delete(`${data.owner}_`) 
await  room.delete(); 
   await db.delete(`shop_${shop.id}`);   
        i.editReply('**تـم حـذف المتجر بـنـجـاح**'); 
        } 
}break;
      case "delete-channel": {
     const channel = i.options.getChannel('channel')
    let r = i.options.getString('reason')
    let ch = await i.guild.channels.cache.get(channel.id)
        let em = new EmbedBuilder()
    .setTitle("تم حذف الروم")
    .setDescription(`**__
الروم : ${channel} 
عن طريق الاداري : ${i.user}
بسبب \n ${r}
__**`)
   .setColor("#210852")
    await i.reply({embeds:[em]},{content :`**تم حذف الروم ${channel} بنجاح**`})
    await ch.delete()
}break; 
case "disable":{
          await i.deferReply({ ephemeral: true });
                const shop = i.options.getChannel('shop');
                const reason = i.options.getString('reason');
          
                const { member, guild } = i;
                
if (!member.roles.cache.has(config.admins)) {
        await i.editReply(`لـيـس لـديـك صـلاحـيـة لإسـتـخـدام هـذا الأمـر تـحـتـاج رتـبـه <@&${config.admins}>`);
        return;
    }
                const datap = await db.get(`shop_${shop.id}`);
                if (!datap) {
                    await i.editReply('**هـذا الـروم لـيـس مـتـجـر**');
                    return;
                }
                const iiff = await i.guild.channels.fetch(shop.id);
              
  
 if (datap.status === "0" ){
     
  i.editReply('**هـذا الـروم مـعـطـل بـالـفـعـل**')   
    return; 
     } 
  if ( datap.status === "1") {
                    await iiff.permissionOverwrites.edit(i.guild.roles.everyone, {
                        ViewChannel: false,
                    });
                    const embedlog = {
                        title: `تـم تـعـطـيـل الـمـتـجـر`,
                        description: `الـمـسـؤول : <@${i.user.id}>`,
                        fields: [
                            {

                               name: 'الـسـبـب',
                                value: reason ,
                                inline: true,
                            },
                              

                       ],
                        footer: {
                            text: `Dev By : bh.x7`,
                        },
                        timestamp: new Date(),
                    };
                    i.guild.channels.fetch(shop.id)
                        .then(channel => {
                            channel.send({ content: `<@${datap.owner}>`, embeds: [embedlog] });
                        });
                    await i.editReply('**تـم تـعـطـيـل الـمـتـجـر بـنـجـاح**');
  db.set(`shop_${shop.id}.status`,"0")          
      const embeddlog = {
      title: `تـم تـعـطـيـل مـتـجـر `,
      description: `الـمـسـؤول : <@${i.user.id}> `,
      fields: [
   {
          name: 'الـمـتـجـر   ',
          value: `<#${shop.id}>`,
          inline: true
        },
          
          {
          name: 'الـسـبـب',
          value: reason,
          inline: true
        }, 
        
       
      ],
      
      footer: {
        text: `Dev By : bh.x7`,
      },
 timestamp: new Date(),
    };
         const logg = i.guild.channels.cache.get(config.logs)
          logg.send({embeds:[embeddlog]}); 
  }
      } break; 
            case "coins": {
const user = i.options.getUser('user') || i.user;
const blacklisted = await db.get('blacklist') || [];

if (blacklisted.includes(user.id)) {
return i.reply('**أنت في البلاك لست، مش هتقدر تعرض عدد العملات!**');
}

const has = await db.get(`coins_${user.id}`) || 0;
i.reply({ content: `**-${user.username} | عدد العملات الخاص بك الحالي هو \`$${has}\` 💰**` });
} break;
            case "remove-coins": {
                    const user = i.options.getUser('user');
    let amount = i.options.getNumber('amount');
    const reason = i.options.getString('reason');
let coins = await db.get(`coins_${user.id}`) || 0;
    if (coins < 0) return i.reply(`**هذا الشخص فعلا ليس لديه عملات**`)
    if (amount >= coins) amount = coins;
    await db.sub(`coins_${user.id}`,amount)
    i.reply(`**تم ازالة ${amount} عملة من المستخدم ${user}**`)
    const embed = new EmbedBuilder()

    .setDescription(`**تم ازالة ${amount} عملة من المستخدم ${user} عن طريق الاداري ${i.user} \n بسبب: ${reason}**`)
     const logg = i.guild.channels.cache.get(config.logs)
    logg.send({embeds: [embed]})
  
                       } break; 

case "active": {

  await i.deferReply({ ephemeral: false });

  const { member, guild } = i;

  if (!member.roles.cache.has(config.admins)) {

    await i.editReply(`لـيـس لـديـك صـلاحـيـة لإسـتـخـدام هـذا الأمـر تـحـتـاج رتـبـه <@&${config.admins}>`);

    return;

  }

  const shopi = i.options.getChannel('shop') || i.channel;

  const shopoo = await i.guild.channels.fetch(shopi.id);

  if (!shopoo) {

    await i.editReply('**لا أسـتـطـيـع الـعـثـور عـلـي هـذه الـروم**');

    return;

  }

  const shppp = await db.get(`shop_${shopi.id}`);

  if (!shppp) {

    await i.editReply('**هـذا الـروم لـيـس مـتـجر**');

    return;

  }

  if (shppp.status === "1") {

    await i.editReply('**الـروم لـيـس مـعـطـل**');

    return;

  }

  if (shppp.status === "0") {

    await shopi.permissionOverwrites.edit(i.guild.roles.everyone, {

      ViewChannel: true,

    });

    const embedlog = {

      title: `تـم تـفـعـيـل الـمـتـجـر`,

      description: `يـرجـي قـرائـه الـقـوانـيـن و الإلـتـزام بـهـا `,

      footer: {

        text: `Dev By : bh.x7 `,

      },

      timestamp: new Date(),

    };

    const uuiio = await db.get(`shop_${shopi.id}`);

    await db.set(`shop_${shopi.id}.status`, "1");

    await shopi.send({ embeds: [embedlog], content: `<@${uuiio.owner}>` });

    await i.editReply('**تـم تـفـعـيـل الـمـتـجـر بـنـجـاح**');

    const embedlogi = {

      title: `تـم تـفـعـيـل مـتـجـر`,

      description: `الـمـسـؤول : <@${i.user.id}> `,

      fields: [

        {

          name: 'الـمـتـجـر  : ',

          value: `<#${shopi.id}>`,

          inline: true,

        },

      ],

      footer: {

        text: `Dev By : bh.x7`,

      },

      timestamp: new Date(),

    };

    const logg = i.guild.channels.cache.get(config.logs);

    if (logg) {

      await logg.send({ embeds: [embedlogi] });

    }

  } else {

    await i.editReply('**حـدث خـطـأ**');

  }

}break; 
      case "delete-ticket": {
     const channel = i.options.getChannel('channel')
    let r = i.options.getString('reason')
    let ch = await i.guild.channels.cache.get(channel.id)
        let em = new EmbedBuilder()
    .setTitle("تم حذف التكت")
    .setDescription(`**__
اتكت : ${channel} 
عن طريق الاداري : ${i.user}
بسبب \n ${r}
__**`)
   .setColor("#210852")
    await i.reply({embeds:[em]},{content :`**تم حذف التكت ${channel} بنجاح**`})
    await ch.delete()
}break; 

case "show": {

  await i.deferReply({ ephemeral: false });

  const { member, guild } = i;

  if (!member.roles.cache.has(config.admins)) {

    await i.editReply(`لـيـس لـديـك صـلاحـيـة لإسـتـخـدام هـذا الأمـر تـحـتـاج رتـبـه <@&${config.admins}>`);

    return;

  }

  const channel = i.options.getChannel('channel') || i.channel;



  if (!channel) {

    await i.editReply('**لا أسـتـطـيـع الـعـثـور عـلـي هـذه الـروم**');

    return;

  }

    await channel.permissionOverwrites.edit(i.guild.roles.everyone, {

      ViewChannel: true,

    });

    const embedlog = {

      title: `تـم اظهار الروم`,

      description: `الروم مرئيه للجميع `,

      footer: {

        text: `Dev By : bh.x7 `,

      },

      timestamp: new Date(),

    };



    await channel.send({ embeds: [embedlog]});

    await i.editReply('**تـم اظهار الروم بـنـجـاح**');

    const embedlogi = {

      title: ` تم اظهار الروم`,

      description: `الـمـسـؤول : <@${i.user.id}> `,

      fields: [

        {

          name: 'الروم  : ',

          value: `<#${channel.id}>`,

          inline: true,

        },

      ],

      footer: {

        text: `Dev By : bh.x7`,

      },

      timestamp: new Date(),

    };

    const logg = i.guild.channels.cache.get(config.logs);

    if (logg) {

      await logg.send({ embeds: [embedlogi] });

    }

} break;
                    case "add-coins": {
                const user = i.options.getUser('user');
    const amount = i.options.getNumber('amount');
    const reason = i.options.getString('reason');
    
    await db.add(`coins_${user.id}`,amount)
    i.reply(`**تم اضافة ${amount} عملة للمستخدم ${user}**`)
                            const embed = new EmbedBuilder()
    
    .setDescription(`**تم اضافة ${amount} عملة للمستخدم ${user} عن طريق الاداري ${i.user} \n بسبب: ${reason}**`)
                                const logg = i.guild.channels.cache.get(config.logs);
    logg.send({embeds: [embed]})
    } break;
        case "unwarn": {
      await i.deferReply({ephemeral : true})
      let amount = i.options.get('amount').value
      let shop = i.options.getChannel('shop')
      shop = i.guild.channels.cache.get(shop.id)
      let data = await db.get(`shop_${shop.id}`)
const {guild,member} = i; 
 if (!member.roles.cache.has(config.admins)) {
        await i.editReply(`لـيـس لـديـك صـلاحـيـة لإسـتـخـدام هـذا الأمـر تـحـتـاج رتـبـه <@&${config.admins}>`);
        return;
    }
     if(!data){
    await i.editReply({content : `** هـذة الـروم لـيـسـت مـتـجـرا  **`});
    return;
  }
    if (data.warns - amount < 0){
    await i.editReply({content : `** بـتـشـيـل ${amount} كـيـف و عـدد تـحـذيـرات المـتـجـر ${data.warns} اصـلا **`});
    return;
}
    if(shop && data){
    await db.sub(`shop_${shop.id}.warns` , amount);
    await i.editReply({content : `**تـم ازالـة ${amount} تـحـذيـرات مـن مـتـجـر بـ نـجـاح ${shop}\n عـدد تـحـذيـرات المـتـجـر : ${data.warns}**`})
    await shop.send({content : `**تـم ازالـة ${amount} تـحـذيـرات مـن المـتـجـر \n عـدد تـحـذيـرات المـتـجـر : ${data.warns}**`})
    }
          
      } break;
      case "come": {
          let user = i.options.getUser('user');
          let reason = i.options.getString('reason');
          if (i.user.id == user.id)
          {
        return i.reply({ content: `**تخيل اكون غبي لدرجة احاول ابعت ل نفسي رسالة استدعاء ${user}**` });
          }
          const callEmbed = {
              title: 'تـم اسـتـدعـائـك',
              description: `مـرحـبـا ${user}, ${i.user.username} قـام بـ اسـتـدعـائـك`,
              fields: [
                  {
                      name: 'تـوجـه لـ روم',
                      value: `<#${i.channel.id}>`,
                      inline: true
                  },
                  {
                      name: 'سـبـب اسـتدعائـك',
                      value: `**${reason}**` || 'No reason provided',
                      inline: true
                  },
                  {
                      name: 'قام  باسـتـدعـائـك',
                      value: `<@${i.user.id}>`,
                      inline: true
                  }
              ],
              footer: {
                  text: 'يرجى الذهاب با اسرع وقت ممكن',
                  iconURL: i.user.displayAvatarURL(),
              }
          };
          i.reply({ content: `Done, I have sent a DM message to ${user}` });
          try {
              await user.send({ embeds: [callEmbed] });
          } catch (error) {
              console.error(`حـدثـت مـشـكـلـة أثـنـاء الارسـال ${user.tag}: ${error}`);
          }
  } break;
  case "send-message-to-all-shops": {
    await i.deferReply({ ephemeral: true, content: "**جاري التحميل...**" });

    const { guild, member } = i;
    if (!member.roles.cache.has(config.admins)) {
        await i.editReply(`لا تمتلك الصلاحيات الكافية لاستخدام هذا الأمر، يجب أن تكون برتبة <@&${config.admins}>`);
        return;
    }

    try {
        // Retrieve all shops from the database
        const allKeys = await db.all();
        const shopKeys = await db.get(`shop_`);

//        if (!shopKeys) {
  //          await i.editReply('لم يتم العثور على أي متاجر.');
    //        return;
      //  }

        for (const shopKey of shopKeys) {
            const shopData = await db.get(shopKey);
            const shopChannelId = shopKey.replace('shop_');

            const shopChannel = await guild.channels.fetch(shopChannelId);
            if (!shopChannel || shopChannel.type !== 'GUILD_TEXT') {
                console.error(`Shop channel with ID ${shopChannelId} not found or is not a text channel.`);
                continue;
            }

            console.log(`Processing shop channel: ${shopChannel.name} (${shopChannel.id})`);

            // Send a message to the shop channel
            const messageContent = `Hello ${shopData.owner}, this is a message to your shop: ${shopChannel.name}`;
            await shopChannel.send(messageContent);
            console.log(`Message sent to shop channel: ${shopChannel.name}`);

            // Log the action
            const logChannel = guild.channels.cache.get(config.logs);
            if (logChannel) {
                await logChannel.send(`Sent message to shop channel ${shopChannel.name}`);
                console.log(`Logged the action in channel: ${logChannel.name}`);
            }
        }

        await i.editReply('تم إرسال رسالة إلى جميع المتاجر بنجاح.');
    } catch (error) {
        console.error('Error sending message to shops:', error);
        await i.editReply('حدث خطأ أثناء محاولة إرسال رسالة إلى المتاجر.');
    }
} break;
      case "add-shop-data": {
      const logshop = await client.channels.fetch(`${config.logs}`);
      let typee = i.options.get('type').value
      let owner = i.options.getUser('owner')
      let ch = i.options.getChannel('shop')
      typee = types.find(x => x.id === typee)
                      const setings = typee;
      let par = await i.guild.channels.cache.get(setings.id)
      owner = i.guild.members.cache.get(owner.id)
      if (!owner) return i.reply({content: '**لـم يـتـم العـثـور عـلـى هـذا الشـخـص**', ephemeral: true})
 if ( !i.member.roles.cache.has(`${config.admins}`)) {
return i.reply({ content: '** انت لا تمتلك الصلاحيات الكافيه لأستخدام هذا الامر **', ephemeral: true });
}
      let admins = i.guild.roles.cache.get(config.admins)
      let role = i.guild.roles.cache.get(setings.role)
      if (role) {
        try {
        owner.roles.add(role)
      } catch {}
    }
      if (!par) return i.reply({content:'**لم اتمكن من العثور على كاتقوري هذا النوع**', ephemeral: true})
      await i.deferReply({})
          let datecreated = `<t:${parseInt(Date.now() / 1000)}:R>`;
    await db.set(`shop_${ch.id}`, {
      owner: owner.id,
      type: setings.role,
      every: setings.every,
      here: setings.here,
      shop: setings.shop,
      date: datecreated
    })
     await db.set(`shop_${ch.id}.status`,"1") 
           const em5 = {
            title: ` ** تم اضافة المتجر للداتا : ** `,
            description: `**__ - المـنـشـنـات :__\n\`•\` everyone: ${setings.every} \n \`•\` here: ${setings.here} \n \`•\` shop Role: ${setings.shop}**`,
            author: {
                name: `${i.guild.name}`,
                icon_url: i.guild.iconURL({ size: 1024 }),
            },
            footer: {
                text: `Dev By : bh.x7`,
            },
            fields: [
                {
                    name: 'صـاحب المتـجـر',
                    value: `<@${owner.id}>`,
                    inline: true
                },
                {
                    name: 'نـوع المـتـجـر',
                    value: `<@&${setings.role}>`,
                    inline: true
                },
                {
                    name: 'مـوعـد اضافة المـتـجـر',
                    value: `<t:${parseInt(Date.now() / 1000)}:R>`,
                    inline: true
                },
            ],
            timestamp: new Date(),
        };
    let data = db.get(`shop_${ch.id}`)
    await ch.send({content : `**تـم اضافة المـتـجـر بـ نـجـاح** ${ch}`, embeds : [em5]})
    await logshop.send({content : `**تـم اضافة المـتـجـر بـ نـجـاح** ${ch}`, embeds : [em5]})
    await i.editReply({content : `**تـم اضافة المـتـجـر بـ نـجـاح** ${ch}`, embeds : [em5]})
  } break;     
   case "say-emabed": {
       const ch = i.options.getChannel('room');
       const title = i.options.getString(`title`);
       const msg = i.options.getString(`msg`);
       const im = i.options.getString(`image`);
        const guild = i.guild;
const serverName = guild.name;
const serverIcon = guild.iconURL();
       
    const embed = new EmbedBuilder()
        .setTitle(`${title || `${serverName}`}`) 
        .setDescription(`${msg}`)                                                  
        .setColor('#2196F3')
        .setImage(im) 
        .setThumbnail(serverIcon)
        .setTimestamp()
    	.setFooter({ text: `by ${i.user.tag}`, iconURL: `${serverIcon}` })
                       
   await ch.send({ embeds: [embed]}) 
       
        i.reply({ content: '** Done ✅ **', ephemeral: true });           
} break;     
   case "say": {
       const ch = i.options.getChannel('room');
       const msg = i.options.getString(`msg`);         
   await ch.send({ content: `${msg}`}) 
       
        i.reply({ content: '** Done ✅ **', ephemeral: true });           
    } break;
      case "shop": {
      const logshop = await client.channels.fetch(`${config.logs}`);
      let typee = i.options.get('type').value
      let name = i.options.getString('name')
      let owner = i.options.getUser('owner')
      name = name.replaceAll(' ', '・')
      typee = types.find(x => x.id === typee)
                      const setings = typee;
      let par = await i.guild.channels.cache.get(setings.id)
      owner = i.guild.members.cache.get(owner.id)
      if (!owner) return i.reply({content: '**لـم يـتـم العـثـور عـلـى هـذا الشـخـص**', ephemeral: true})
      let admins = i.guild.roles.cache.get(config.admins)
      let role = i.guild.roles.cache.get(setings.role)
      if (role) {
        try {
        owner.roles.add(role)
      } catch {}
    }
      if (!par) return i.reply({content:'**لم اتمكن من العثور على كاتقوري هذا النوع**', ephemeral: true})
          if ( !i.member.roles.cache.has(`${config.admins}`)) {
return i.reply({ content: '** انت لا تمتلك الصلاحيات الكافيه لأستخدام هذا الامر **', ephemeral: true });
}
      await i.deferReply({})
      const ch = await i.guild.channels.create({
      name: `${config.prefix}${name}`,
      type: 0,
      parent: par,
      permissionOverwrites: [
        {
          id: owner.id,
          allow: ['SendMessages','MentionEveryone','EmbedLinks','AttachFiles','ViewChannel']
        },
        {
          id: i.guild.roles.everyone,
          deny: ['SendMessages'],
          allow: ['ViewChannel']
        },
        {
          id: admins.id,
          allow: ['SendMessages','MentionEveryone','EmbedLinks','AttachFiles','ViewChannel']
        }
      ]
    })
      

     let datecreated = `<t:${parseInt(Date.now() / 1000)}:R>`;
    await db.set(`shop_${ch.id}`, {
      owner: owner.id,
      type: setings.role,
      every: setings.every,
      here: setings.here,
      shop: setings.shop,
      date: datecreated
    })
    await db.set(`shop_${ch.id}.status`,"1") 
    let data = db.get(`shop_${ch.id}`)
 const em5 = new EmbedBuilder()
        .setTitle('**تم انشاء متجر : **')
             .setDescription( ` **
> <a:Stars:1371238596018962565>  \﹣\ المـتـجـر : ${ch}
> 
> <a:Stars:1371238596018962565>  \﹣\ صـاحـب المـتـجـر : ${owner}
> 
> <a:Stars:1371238596018962565>  \﹣\ نـوع المـتـجر : ${setings.nametype|| 'لم يتم العثور عليه'}
> 
> <a:Stars:1371238596018962565>  \﹣\ رتبة هاذا النوع  : <@&${setings.role}> 
> 
> <a:Stars:1371238596018962565>  \﹣\ تم انـشائـة منذ : <t:${parseInt(Date.now()/ 1000)}:R>


<a:OzFDenNG:1371238028940673045> \-\ __ @everyone :  ${setings.every} __
<a:IMG_1670:1371237914146770974> \-\ __ @here :  ${setings.here} __
<:Cart:1371238330242568283> \-\ __ <@&${config.shoprole|| 'لم يتم العثور عليه'}> :  ${setings.shop} __
**`) // الوصف كما هو في كودك الأصلي
        .setAuthor({ name: i.guild.name, iconURL: i.guild.iconURL({ size: 1024 }) })
        .setFooter({ text: 'By شـمـالـي  :) (bh.x7)' })
        .setTimestamp()
        .setThumbnail(i.guild.iconURL({ size: 1024 }))
        .setImage(`${config.line}`);

    await ch.send({embeds: [em5]})
    await logshop.send({embeds: [em5]})
    await i.editReply({content : `**تـم انـشـاء المـتـجـر بـ نـجـاح** ${ch}` , embeds : [em5]})
 } break;
      case "mentions": {
    let shop = i.channel
  try {
    const line = config.line;
    const shopData = await db.get(`shop_${shop.id}`)
    if (!shopData) {
    return i.reply({content: `**هذا الشات ليس متجرا**`, ephemeral: true , files: [line]});
     } 
      const setings = shopData;
let row7 = new ActionRowBuilder()
.addComponents(new ButtonBuilder()
.setLabel("شراء منشنات")
.setStyle("Primary")
.setCustomId("mention"),
 new ButtonBuilder()
          .setLabel("ازالة تحذير")
          .setStyle(ButtonStyle.Secondary)
          .setCustomId("rewarn"),
new ButtonBuilder()
.setLabel("اضافة شريك")
.setStyle("Primary")
.setCustomId("partner"), 
 new ButtonBuilder()
.setLabel("تشفير")
.setStyle("Primary")
.setCustomId("tashfeerk")
)
     const evay = new EmbedBuilder()
    .setAuthor({ name: i.guild.name , iconURL: i.guild.iconURL() })
    .setFooter({ text: i.guild.name , iconURL: i.guild.iconURL() }) //اذا تبي صورة تحت امسح // من اول السطر 
    .setThumbnail(i.guild.iconURL())
    .setTitle(`المنشنات`)
    .setColor('#210852') 
    .setDescription(`**
<a:OzFDenNG:1371238028940673045> - \`every\`: ${setings.every}
<a:IMG_1670:1371237914146770974> - \`here\`: ${setings.here}
<:Cart:1371238330242568283> - \`Shop\`: ${setings.shop}**`)
    .setTimestamp()
    .setImage(`${config.line}`)  
      if (shopData) {
        i.reply({embeds: [evay] ,components: [row7]});
i.channel.send({files: [line]});
      }
  } catch (error) {
    console.error(error);
    i.reply(`${error}`);
  }
          } break;
      case "ads-mentions": {
    let ads = i.channel
  try {
    const line = config.line;
    const adsData = await db.get(`ads_${ads.id}`)
    if (!adsData) {
    return i.reply({content: `**هذا الشات ليس اعلانا**`, ephemeral: true , files: [line]});
     } 
      const setings = adsData;
      if (shopData) {
        i.reply({content: `**
- \`every\`: ${setings.every}
- \`here\`: ${setings.here}
*`, components: idk });
i.channel.send({files: [line]});
      }
  } catch (error) {
    console.error(error);
    i.reply(`${error}`);
  }
} break;
      case "shop-data": {
      try {
    const line = config.line;
    const shopData = await db.get(`shop_${i.channel.id}`);
    const {every , here , shop , owner , type , date , warns} = shopData
    const em5 = {
            title: ` **مـعـلـومـات مـتـجـر : ${i.channel.name}** `,
            description: `**__ - المـنـشـنـات :__\n\`•\` everyone: ${every} \n \`•\` here: ${here} \n \`•\` shop Role: ${shop}**`,
            author: {
                name: `${i.guild.name}`,
                icon_url: i.guild.iconURL({ size: 1024 }),
            },
            footer: {
                text: `Dev By : bh.x7.`,
            },
            fields: [
                {
                    name: 'صـاحب المتـجـر',
                    value: `<@${owner}>`,
                    inline: true
                },
                {
                    name: 'نـوع المـتـجـر',
                    value: `<@&${type}>`,
                    inline: true
                },
                {
                    name: 'تـحـذيـرات المـتـجـر',
                    value: `${warns || 0}`,
                    inline: true
                },
                {
                    name: 'مـوعـد انـشـاء المـتـجـر',
                    value: `${date}`,
                    inline: true
                },
            ],
            timestamp: new Date(),
        };
    if (shopData) {
        i.reply({content: `مـعـلـومـات مـتـجـر : ${i.channel}`, embeds : [em5]});
      }
    if (!shopData) {
        i.reply({content: `**هذا الشات ليس متجرا**`, ephemeral: true , files: [line]});
      }
  } 
      catch (error) {
        console.error(error);
        i.editReply("حدثت مشكلة ما.");
  }
} break;
      case 'set-mention': {
        const channelId = i.options.get('shop').value;
        const mentionStyle = i.options.get('mention').value;
        const count = i.options.get('count').value;
        const data = await db.get(`shop_${channelId}`)
        if (!data) return await i.reply({ content: `❌ **لا يمكنني العثور على هذا المتجر !**`, ephemeral: true })
        if (mentionStyle === 'everyone') {
          await db.set(`shop_${channelId}.every`, count)
        } else if (mentionStyle === 'here') {
          await db.set(`shop_${channelId}.here`, count)
        } else if (mentionStyle === 'shop_role') {
          await db.set(`shop_${channelId}.shop`, count)
        }
        await i.reply({ content: `✅ **تم التعديل على عدد منشنات المتجر <#${channelId}> بنجاح.**` })
      } break;
      case "warns": {
      try {
    const line = config.line;
    const shopData = await db.get(`shop_${i.channel.id}`);
      const setings = shopData;
  // const warnss = shopData.warns;

    const em5 = {
            author: {
                name: `${i.guild.name}`,
                icon_url: i.guild.iconURL({ size: 1024 }),
            },
            footer: {
                text: `Dev By : bh.x7.`,
            },
            fields: [
                {
                    name: 'تـحـذيـرات المـتـجـر',
                    value: `${shopData.warns || 0}`,
                    inline: true
                },
            ],
            timestamp: new Date(),
        };
    if (shopData) {
        i.reply({embeds : [em5]});
      }
    if (!shopData) {
        i.reply({content: `**هذا الشات ليس متجرا**`, ephemeral: true , files: [line]});
      }
  } 
      catch (error) {
        console.error(error);
        i.reply("حدثت مشكلة ما.");
  }
    } break;
case 'add-auto-line': {
        const channelId = i.options.get('channel').value;
        if (!channelId) {
          return i.reply({ content: '** لـم يـتـم ادخـال ايـدي روم . **'});
        }
        const channel = i.guild.channels.cache.get(channelId);
        if (!channel) {
          return i.reply({ content: '** تـم ادخـال ايـدي روم خـاطـئ. **'});
        }
        if (config['auto-line-channels'].includes(channelId)) {
          return i.reply({ content: '**هذا الروم مـسـجـل بالفـعـل .**'});
        }
        config['auto-line-channels'].push(channelId);
        fs.writeFile('./config.json', JSON.stringify(config, null, 2), (err) => {
          if (err) {
            console.error('Error writing to config file:', err);
          }
          i.reply({ content: `**تـم اضافـة الروم : <#${channelId}> الى رومـات خـط تـلـقائي ب نـجـاح.**`});
        });
      } break;
      case 'remove-auto-line': {
          const channelId = i.options.get('channel').value;
          if (!channelId) {
            return i.reply({ content: '** لـم يـتـم ادخـال ايـدي روم .**' });}
          const channel = i.guild.channels.cache.get(channelId);
          if (!channel) {
            return i.reply({ content: '** تـم ادخـال ايـدي روم خـاطـئ. **'});
          }
          const channelIndex = config['auto-line-channels'].indexOf(channelId);
          if (channelIndex === -1) {
        return i.reply({ content: '** هـذهي الروم لـيـسـت مـسـجـلـة فـي  رومـات خـط تـلـقائي .**'});
          }
          config['auto-line-channels'].splice(channelIndex, 1);
          fs.writeFile('./config.json', JSON.stringify(config, null, 2), (err) => {
            if (err) {
              console.error('Error writing to config file:', err);
              return i.reply({ content: 'Error removing channel from auto line channels.'});
            }
            i.reply({ content: `**تـم ازالـة الروم : <#${channelId}> مـن رومـات  خـط تـلـقائي بـ نـجـاح.**`});
          });
        } break;
        case 'show-auto-lines': {
       const taxChannels = config['auto-line-channels'];
        if (taxChannels.length === 0) {
            return i.reply({ content: 'لا يـوجـد رومـات خط تلقائي في الداتـا.' });
          }

          const channelMentions = taxChannels.map(channelId => `<#${channelId}>`);

          i.reply({ content: `**رومـات الخط التلقائي : ${channelMentions.join(', ')}**` });
      } break;
case 'add-tax-channel': {
        const channelId = i.options.get('channel').value;
        if (!channelId) {
          return i.reply({ content: '** لـم يـتـم ادخـال ايـدي روم . **'});
        }
        const channel = i.guild.channels.cache.get(channelId);
        if (!channel) {
          return i.reply({ content: '** تـم ادخـال ايـدي روم خـاطـئ. **'});
        }
        if (config['tax-channels'].includes(channelId)) {
          return i.reply({ content: '**هذا الروم مـسـجـل بالفـعـل فـي رومـات الضـريـبـة.**'});
        }
        config['tax-channels'].push(channelId);
        fs.writeFile('./config.json', JSON.stringify(config, null, 2), (err) => {
          if (err) {
            console.error('Error writing to config file:', err);
          }
          i.reply({ content: `**تـم اضافـة الروم : <#${channelId}> لـ رومـات الضـرائـب بـ نـجـاح.**`});
        });
      } break;
      case 'remove-tax-channel': {
          const channelId = i.options.get('channel').value;
          if (!channelId) {
            return i.reply({ content: '** لـم يـتـم ادخـال ايـدي روم .**' });}
          const channel = i.guild.channels.cache.get(channelId);
          if (!channel) {
            return i.reply({ content: '** تـم ادخـال ايـدي روم خـاطـئ. **'});
          }
          const channelIndex = config['tax-channels'].indexOf(channelId);
          if (channelIndex === -1) {
        return i.reply({ content: '** هـذهي الروم لـيـسـت مـسـجـلـة فـي رومـات الضـرائـب .**'});
          }
          config['tax-channels'].splice(channelIndex, 1);
          fs.writeFile('./config.json', JSON.stringify(config, null, 2), (err) => {
            if (err) {
              console.error('Error writing to config file:', err);
              return i.reply({ content: 'Error removing channel from tax channels.'});
            }
            i.reply({ content: `**تـم ازالـة الروم : <#${channelId}> مـن رومـات الضـرائـب بـ نـجـاح.**`});
          });
        } break;
        case 'show-tax-channels': {
       const taxChannels = config['tax-channels'];
        if (taxChannels.length === 0) {
            return i.reply({ content: 'لا يـوجـد رومـات ضـرائـب في الداتـا.' });
          }

          const channelMentions = taxChannels.map(channelId => `<#${channelId}>`);

          i.reply({ content: `**رومـات الضـرائـب : ${channelMentions.join(', ')}**` });
} break;
 case 'add-autoreply': {
      const keyword = i.options.getString('keyword');
      const reply = i.options.getString('reply');
      
      const guildId = i.guild.id;
      await db.set(`autoreply_${guildId}_${keyword}`, reply);
      
      i.reply(`Auto-reply set for keyword **${keyword}** with reply **${reply}** in this server.`);
 }   break;
    case 'remove-autoreply': {
      const keyword = i.options.getString('keyword');
      
      const guildId = i.guild.id;
      const autoreply = await db.get(`autoreply_${guildId}_${keyword}`);
      
      if (autoreply) {
        await db.delete(`autoreply_${guildId}_${keyword}`);
        i.reply(`تم حذف الرد التلقائي للكلمة **${keyword}** في هذا السيرفر.`);
      } else {
        i.reply(`لا يوجد رد تلقائي للكلمة **${keyword}** في هذا السيرفر.`);
      }
  } break;
case 'add-bad-word': {
 const word = i.options.getString('word').toLowerCase();
    const guildId = i.guild.id;

    let bannedWords = await db.get(`bannedWords_${guildId}`) || [];
    if (bannedWords.includes(word)) {
      return i.reply('هذه الكلمة ممنوعة بالفعل.');
    }

    bannedWords.push(word);
    await db.set(`bannedWords_${guildId}`, bannedWords);
    i.reply(`تم إضافة الكلمة "${word}" إلى قائمة الكلمات الممنوعة.`);
  } break;
case 'remove-bad-word': {
 const word = i.options.getString('word').toLowerCase();
    const guildId = i.guild.id;

    let bannedWords = await db.get(`bannedWords_${guildId}`) || [];
    if (!bannedWords.includes(word)) {
      return i.reply('هذه الكلمة ليست ممنوعة.');
    }

    bannedWords = bannedWords.filter(w => w !== word);
    await db.set(`bannedWords_${guildId}`, bannedWords);
    i.reply(`تم حذف الكلمة "${word}" من قائمة الكلمات الممنوعة.`);
    } break;
 case "change-name"  :  {
                        await i.deferReply({ ephemeral: true,content: "**loading...**" }); 
const shop = i.options.getChannel('shop') 
const newj = i.options.getString('new-name') 
            const {guild,member} = i; 
 if (!member.roles.cache.has(config.admins)) {
        await i.editReply(`لـيـس لـديـك صـلاحـيـة لإسـتـخـدام هـذا الأمـر تـحـتـاج رتـبـه <@&${config.admins}>`);
        return;
    }
                        const chan = await i.guild.channels.cache.get(shop.id) 
      if (!chan)  {
  i.editReply('**لا اسـتـطـيـع الـعـثـور عـلـي هـذه الروم**');
                        return; 
          } 
const data = db.get(`shop_${shop.id}`) 
if (!data){
    i.editReply('**هـذا الـروم لـيـس مـتـجـر**'); 
    return;  
    } 
 if (chan && data)  {
     const naeee = newj.replaceAll(' ', '・');
          const opi = `${config.prefix}${naeee}`
     if (chan.name === opi)  {
     i.editReply('**هـذا هـو أسـم الـمـتـجـر بـالـفـعـل**')   
         return; 
         } 
     if (newj.length <= 3 || newj.length > 15) {
          await i.editReply('**يـجـب ان يـكـون الأسـم اكـثـر مـن ثـلاث احـرف و اقـل مـن 15 حـرف **');
          return;
       } else {
   chan.setName(opi) 
           i.editReply(`**تـم تـغـيـيـر أسـم الـمـتـجـر بـنـجـاح**`);
           } 
     } 
            }break; 

     

case "change-type"  :  {

    await i.deferReply({ ephemeral: true,content: "**loading...**" }); 

  const  shop = i.options.getChannel('shop')

    let typeu = i.options.get('new-type').value

const  type = types.find(x => x.id === typeu) 

const par = type.id

     const {guild,member} = i; 

 if (!member.roles.cache.has(config.admins)) {
        await i.editReply(`لـيـس لـديـك صـلاحـيـة لإسـتـخـدام هـذا الأمـر تـحـتـاج رتـبـه <@&${config.admins}>`);
        return;
    }

    if (!par) return i.editReply({content:'**لم اتمكن من العثور على كاتقوري هذا النوع**', ephemeral: true})

    const shopuu = await i.guild.channels.cache.get(shop.id) 

    if (!shopuu)  {

        i.editReply('**لا اسـتـطـيـع الـعـثـور عـلـي الـمـتـجـر**')

        

        return; 

        } 

    const data = db.get(`shop_${shop.id}`) 

    if (!data)  {

  i.editReply('**هـذا الـروم لـيـس مـتـجـر**');     

        return; 

        }

    if ( data  && shopuu)  {

  const      typeu = types.find(x => x.id === shopuu.parentId) 

   

  if (typeu.id === type.id)  {

      

  i.editReply('**هـذا هـو نـوع الـمـتـجـر بـالـفـعـل**');    

 return;  

  } 

  

     const embedlog = {

      title: `تـم تـغـيـيـر نـوع مـتـجـر`,

      description: `الـمـسـؤول : <@${i.user.id}> `,

      fields: [

   {

          name: 'الـمـتـجـر   ',

          value: `<#${shop.id}>`,

          inline: true

        },

          

          {

          name: 'الـنـوع الـقـديـم',

          value: `<@&${typeu.role}>`,

          inline: true

        },

          {

          name: 'الـنـوع الـجديـد',

          value: `<@&${type.role}>`,

              inline: true

      

        

          } 

        

      ],

      

      footer: {

        text: `Dev By : bh.x7`,

      },

 timestamp: new Date(),

    };

        const logg = i.guild.channels.cache.get(config.logs)

        logg.send({embeds:[embedlog]}); 

        shopuu.setParent(type.id) 

   const uu = data.id

   

        const shu = client.channels.fetch(shop.id) 

        shop.send('**تـم تـغـيـيـر الـمـتـجـر مـن `' + typeu.name +'`' +' الـي `' + type.name +'`**') 

      db.set(`shop_${shop.id}.type`,type.role) 

        i.editReply('**تـم تـغـيـيـر نـوع الـمـتـجـر بـنـجـاح**'); 

    } 

    } break; 
      case "send-tashfeer": {
     const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder()
            .setCustomId("tashfeerk")
            .setLabel(" تـشـفـيـر مـنشـورك")
            .setStyle(ButtonStyle.Secondary)
        );
       await i.reply({content : `done` , ephemeral : true})
       await i.channel.send({
        embeds: [
         {
           title: `**التـشـفـيـر**`,
description: `**❦\`-\` __ لتشفير منشورك يرجى الضغط على اسفل  الايمبد __ , \` وكتابة منشورك \`. **`,
           author: {
             name: `${i.guild.name}`,
             icon_url: i.guild.iconURL({ size: 1024 }),
           },
           footer: {
             text: `Dev By : ali._developer`,
           },
           timestamp: new Date(),
         }
         ],
        components: [ row ]
    });
   } break; 
      case "send-tickets": {
        const btn = new ButtonBuilder()
                      .setCustomId('buy_shop_ticket')
                      .setLabel('شـراء مـتـجـر')
                      .setStyle(ButtonStyle.Secondary)
                      .setEmoji('<a:Money:1371237765060235314>'); 
        const btn2 = new ButtonBuilder()
                       .setCustomId('buy-action') 
                       .setLabel('شـراء مـزاد') 
                       .setStyle(ButtonStyle.Secondary) 
                       .setEmoji('<a:Money:1371237765060235314>')         
        const btn3 = new ButtonBuilder()
                       .setCustomId('buy-order') 
                       .setLabel('شـراء طـلـب') 
                       .setStyle(ButtonStyle.Secondary) 
                       .setEmoji('<a:Money:1371237765060235314>') 
        const btn4 = new ButtonBuilder()
                       .setCustomId('buy--ads') 
                       .setLabel('شـراء اعـلان') 
                       .setStyle(ButtonStyle.Secondary) 
                       .setEmoji('<a:Money:1371237765060235314>') 
    const row = new ActionRowBuilder().addComponents(btn,btn2,btn3);

       await i.reply({content : `done` , ephemeral : true})
       await i.channel.send({
        embeds: [
         {
           title: `**تكتات الشراء**`,
description: `**__
اهلا بكم بقسم التكتات هنا بتلاقوا تقريبا جميع تكتات السيرفر
من حيث شراء متجر و الدعم الفني وغيره نتمنى ان نكون عند حسن ظنكم
__**`,
           author: {
             name: `${i.guild.name}`,
             icon_url: i.guild.iconURL({ size: 1024 }),
           },
             image: {
		url: `${config.bunner}`,
	},
             	thumbnail: {
		url: i.guild.iconURL(),
	},
             footer: {
             text: `Dev By : ali._developer`,
           },
           timestamp: new Date(),
         }
         ],
        components: [ row ]
    });
   } break;
      case "remove-helper": {
    const { options } = i;
    const part = options.getUser("helper");
    const shop = options.getChannel("shop");
    await i.deferReply();
const {guild,member} = i; 
 if (!member.roles.cache.has(config.admins)) {
        await i.editReply(`لـيـس لـديـك صـلاحـيـة لإسـتـخـدام هـذا الأمـر تـحـتـاج رتـبـه <@&${config.admins}>`);
        return;
    }
    try {
        const data = await db.get(`shop_${shop.id}`);
        if (!data) return i.editReply("** هـذة الروم لـيـس مسجل كـ مـتـجـر **");
        const existingPartners = data.partners || [];
        if (!existingPartners.includes(part.id)) {
            return i.editReply(" **هـذا العـضـو لـيـس عـمـيـل فـي هـذا المـتـجـر.** ");
        }
        const shopChannel = await i.guild.channels.fetch(shop.id);
        await shopChannel.permissionOverwrites.delete(part.id);
        const updatedPartners = existingPartners.filter(partnerId => partnerId !== part.id);
        await db.set(`shop_${shop.id}.partners`, updatedPartners);
        await i.editReply(`** العـمـيـل <@${part.id}> تـم ازالـتـه مـن المـتـجـر <#${shop.id}> بـ نـجـاح.**`);
        await shopChannel.send({content: `** تـم ازالـة : <@${part.id}> \n كـ عـمـيـل مـن المـتـجـر **`});
    } 
  catch (error) {
        console.error(error);
        return i.editReply("وجدت مشكلة اثناء اضافة العميل للمتجر.");
    }
   } break;
      case 'add-helper': {
    const { options } = i;
    const part = options.getUser("helper");
    const shop = options.getChannel("shop");
    const shopChannel = await client.channels.fetch(shop.id);  
    await i.deferReply();
const {guild,member} = i; 
 if (!member.roles.cache.has(config.admins)) {
        await i.editReply(`لـيـس لـديـك صـلاحـيـة لإسـتـخـدام هـذا الأمـر تـحـتـاج رتـبـه <@&${config.admins}>`);
        return;
    }
    try {
        const data = await db.get(`shop_${shop.id}`);
   
        if (!data) return i.editReply("** هـذة الـروم لـيـست مسجله كـ مـتـجـر **");
        const existingPartners = data.partners || [];
        if (existingPartners.includes(part.id)) {
            return i.editReply(" **هـذا العـضـو عـمـيـل بـ الفـعـل فـي هـذا المـتـجـر.** ");
        }
        if (data.sellerId === part.id) {
            return i.editReply(" **هـذا العـضـو هـو صـاحـب المـتـجـر و لا يـمـكـنـك اضـافـتـه ك عـمـيـل.** ");
        }
        const shopChannel = await i.guild.channels.fetch(shop.id);
        await shopChannel.permissionOverwrites.edit(part.id, {
            ViewChannel: true,
            SendMessages: true,
            MentionEveryone: true,
            AttachFiles: true
        });
        existingPartners.push(part.id);
        await db.set(`shop_${shop.id}.partners`, existingPartners);
        await i.editReply(`**تـم اضـافـة العـمـيـل <@${part.id}> لـ المـتـجـر <#${shop.id}> بـ نـجـاح.**`);
        await shopChannel.send({content: `** تـم اضـافـة : <@${part.id}> \n كـ عـمـيـل فـ المـتـجـر **`});

    } catch (error) {
        console.error(error);
        return i.editReply("وجدت مشكلة اثناء اتمام العملية.");
    }
       } break; 
      case 'r-mentions': {
  const channelssend = i.options.getChannel('channel') ?? i.channel; 
  const imageembed = i.options.getString('image');
 
    const channels = await i.guild.channels.fetch();
    await i.reply('**بدات عملية اعادة تعيين المنشنات**');
          

    for (const type of types) {
      for (const [ch,channel] of channels) {
        if (channel.parentId && channel.parentId === type.id) {
          await db.set(`shop_${ch}.every`, type.every)
          await db.set(`shop_${ch}.here`, type.here)
          await db.set(`shop_${ch}.shop`, type.shop)
        }
      }
    }
     
 const guild = i.guild;
const serverName = guild.name;
const serverIcon = guild.iconURL();
 const roleMention = `@everyone`;

    await channelssend.send({ content:`${roleMention}` , embeds: [new EmbedBuilder()
.setDescription(`**رسترنا المنشنات كل يوم و انتم بخير**`)
        .setTitle(`** ${serverName} - تم اعادة المنشنات**`)
        .setThumbnail(serverIcon)
        .setImage(imageembed)                                                       
        .setColor('#2196F3')
        .setTimestamp()]

});   
            } break;
// الكود هنا بفرض إن الكود الحالي موجود بالفعل
case 'transfer': {
  const trs = i.options.getUser('user'); // الحصول على المستخدم الهدف
  const amount = i.options.getNumber('amount'); // الحصول على كمية العملة المراد نقلها
  const reason = i.options.getString('reason'); // الحصول على سبب التحويل (اختياري)

  // تأكد من أن القيم موجودة وصحيحة
  if (!trs) return i.reply('**من فضلك حدد مستخدم صحيح للتحويل إليه**');
  if (!amount || amount <= 0) return i.reply('**من فضلك حدد كمية صحيحة من العملة للتحويل**');

  // الحصول على عدد العملات للمرسل
  let sender = await db.get(`coins_${i.user.id}`);
  if (!sender || sender < amount) {
    return i.reply('**ما عندك فلوس يا مطفر**');
  }

  // التحقق إذا كان المستخدم يحاول نقل العملات لنفسه
  if (trs.id === i.user.id) {
    return i.reply('**تحول لنفسك؟ صاحي انت؟**');
  }

  // التحقق من البلاك لست
  const blacklist = await db.get('blacklist') || [];
  if (blacklist.includes(i.user.id)) {
    return i.reply('**أنت في البلاك لست، مش هتقدر تحول!**');
  }

  // التحقق من عمر الحساب
  const accountAge = Date.now() - trs.createdAt; // الحصول على عمر الحساب بالمللي ثانية
  const minimumAge = 30 * 24 * 60 * 60 * 1000; // العمر الأدنى بالمللي ثانية (30 يوم)
  
  if (accountAge < minimumAge) {
    const remainingDays = Math.ceil((minimumAge - accountAge) / (24 * 60 * 60 * 1000));
    return i.reply(`**عمر حسابك أقل من شهر، لازم تستنى ${remainingDays} يوم عشان تقدر تحول**`);
  }
  
  // تنفيذ عملية التحويل
  await db.sub(`coins_${i.user.id}`, amount); // خصم العملات من حساب المرسل
  await db.add(`coins_${trs.id}`, amount); // إضافة العملات للمستخدم الهدف

  i.reply(`**تم تحويل ${amount} عملة للمستخدم ${trs}**`); // رد بنجاح عملية التحويل
} break;

      case 'owner': {
    await i.deferReply()
    const interaction = i;
    const shop = interaction.options.getChannel('shop');
    let newOwner = interaction.options.getMember('new-owner');
const {guild,member} = i; 
 if (!member.roles.cache.has(config.admins)) {
        await i.editReply(`لـيـس لـديـك صـلاحـيـة لإسـتـخـدام هـذا الأمـر تـحـتـاج رتـبـه <@&${config.admins}>`);
        return;
    }
    try {
        const shopData = await db.get(`shop_${shop.id}`);
              const setings = shopData;
       if (!setings) {
           return interaction.editReply({ content: 'هـذة الـروم لـيـست مـتـجـرا.', ephemeral: true });
       }
        const oldOwnerId = shopData.owner;
        const oldOwner = interaction.guild.members.cache.get(oldOwnerId);
        if (!newOwner) {
            return interaction.editReply({ content: 'المـالـك الجـديـد غـيـر صـحـيـح.', ephemeral: true });
        }
        if (oldOwnerId === newOwner.id) {
    return interaction.editReply({ content: `هـذا الشـخـص : <@${newOwner.id}> هـو مـالـك المـتـجـر بـالفـعـل.`, ephemeral: true });
}
        await shop.permissionOverwrites.delete(oldOwner.id);
        await shop.permissionOverwrites.edit(newOwner.id, {
            ViewChannel: true,
            SendMessages: true,
            EmbedLinks: true,
            MentionEveryone: true,
            AttachFiles: true
        });
        await db.set(`shop_${shop.id}.owner`, newOwner.id);
        await interaction.editReply({
            content: `تـم نـقـل مـلـكـيـة المـتـجـر :${shop} الـي : ${newOwner}`
        });
    } 
    catch (error) {
        console.error('Error transferring ownership:', error);
        await interaction.editReply({ content: 'حـدثـت مـشـكـلـة مـا.', ephemeral: true });
    }
  } break;

  case 'fix-problem': {         
  const user = i.options.getUser('user'); 
   await db.delete(`shop_credit_${user.id}`)            
    await db.delete(`buy_shop_ticket_${user.id}`)   
await db.delete(`Support_ticket_${user.id}`);
await db.delete(`scam_ticket_${user.id}`);
await db.delete(`auction_credit_${user.id}`)       
     await db.delete(`auction_ticket_${user.id}`)
await db.delete(`order_credit_${user.id}`);
                            await db.delete(`order_ticket_${user.id}`);
   i.reply(`** تم إصلاح المشاكل ل<@${user.id}>**`);               
    } break;
      case 'changeowner': {
                const data = await db.get(`shop_${i.channel.id}`)
        if (i.user.id === data.owner) { 
        const modal = new ModalBuilder()
          .setCustomId('owner_modal')
          .setTitle('تغيير ملكية المتجر');
        const ownerId = new TextInputBuilder()
          .setCustomId('ownerrId')
          .setLabel('ايدي المالك الجديد')
          .setStyle(TextInputStyle.Short)
          .setRequired(true);
        const firstActionRow = new ActionRowBuilder().addComponents(ownerId);
        modal.addComponents(firstActionRow);
        await i.showModal(modal);
          } else {
       const embed = new EmbedBuilder()
       .setColor('Red')
      .setTitle('Not Shop Owner')
       .setDescription(`You are not the owner of the shop. the owner is <@${data.owner || 'Not found in the database'}>` )
       await i.reply({ embeds: [embed], ephemeral: true });
        }
} break;
      case 'rpartner': {
                const data = await db.get(`shop_${i.channel.id}`)
        if (i.user.id === data.owner) { 
        const modal = new ModalBuilder()
          .setCustomId('rpartner_modal')
          .setTitle('حذف شريك');
        const rpartnerId = new TextInputBuilder()
          .setCustomId('rpartnerId')
          .setLabel('ايدي الشريك')
          .setStyle(TextInputStyle.Short)
          .setRequired(true);
        const firstActionRow = new ActionRowBuilder().addComponents(rpartnerId);
        modal.addComponents(firstActionRow);
        await i.showModal(modal);
          } else {
       const embed = new EmbedBuilder()
       .setColor('Red')
      .setTitle('Not Shop Owner')
       .setDescription(`You are not the owner of the shop. the owner is <@${data.owner || 'Not found in the database'}>` )
       await i.reply({ embeds: [embed], ephemeral: true });
        }
      } break;
 }
  }
  else if (i.isButton()) {
    switch (i.customId) {
 
    case 'buy_shop_ticket': {
      let admins = i.guild.roles.cache.get(config.admins)  
        const data = await db.get(`buy_shop_ticket_${i.member.id}`)
        if (data) return await i.reply({ content: `❌ **رجاء قم بمراجعة تذكرتك قبل فتح تذكرة جديدة - <#${data.channelId}>**`, ephemeral: true })
        
        await i.deferReply({ ephemeral: true }).catch({})
        const channel = await i.guild.channels.create({
          name: `buy shop ${i.user.tag}`,
          type: ChannelType.GuildText,
          parent: setings.catejorytickets,
          permissionOverwrites: [
            {
              id: i.user.id,
              allow: [
                PermissionFlagsBits.AttachFiles,
                PermissionFlagsBits.SendMessages,
                PermissionFlagsBits.ViewChannel,
              ]
            },
           {
              id: admins.id,
              allow: [
                PermissionFlagsBits.AttachFiles,
                PermissionFlagsBits.SendMessages,
                PermissionFlagsBits.ViewChannel,
              ]
            },
            {
              id: i.guild.id,
              deny: [
                PermissionFlagsBits.AttachFiles,
                PermissionFlagsBits.SendMessages,
                PermissionFlagsBits.ViewChannel
              ]
            },
          ]
        });        
        
 await db.set(`buy_shop_ticket_${i.member.id}`, { userId: i.member.id, channelId: channel.id })   
        
  const row = new ActionRowBuilder()
          .addComponents(
            new ButtonBuilder()
              .setCustomId('Meth-shop')
              .setLabel('Emperor')
              .setStyle(ButtonStyle.Primary)   
            .setEmoji('<a:StarYellow:1371241495033679980>')
          )
          .addComponents(
            new ButtonBuilder()
              .setCustomId('Celestial-shop')
              .setLabel('Genius')
              .setStyle(ButtonStyle.Primary)
            .setEmoji('<a:GreenOscarstar:1371238413222805586>')
          )
          .addComponents(
            new ButtonBuilder()
              .setCustomId('Demonlk-shop')
              .setLabel('Supers')
              .setStyle(ButtonStyle.Primary)
           .setEmoji('<a:Blue_star:1371238361787797575>')
          )
          .addComponents(
            new ButtonBuilder()
              .setCustomId('Prime-shop')
              .setLabel('Evil')
              .setStyle(ButtonStyle.Primary)
           .setEmoji('<a:gray_stars:1371241530047856720>')
          )
 
 .addComponents(
            new ButtonBuilder()
              .setCustomId('Super-shop')
              .setLabel('Evil')
              .setStyle(ButtonStyle.Primary)
              .setEmoji('<a:gray_stars:1371241530047856720>')
          )
          
        const row2 = new ActionRowBuilder()
          
          .addComponents(
            new ButtonBuilder()
              .setCustomId('yesclose') 
              .setLabel('Close')
              .setStyle(ButtonStyle.Danger)
              .setEmoji('🔐')
          )
       const evay = new EmbedBuilder()
    .setAuthor({ name: i.guild.name , iconURL: i.guild.iconURL() })
   .setFooter({ text: i.guild.name , iconURL: i.guild.iconURL() }) //اذا تبي صورة تحت امسح // من اول السطر 
    .setThumbnail(i.guild.iconURL())
    .setTitle(`شراء متجر`)
    .setDescription(`يرجى اختيار المتجر المراد شرائه`)
    .setImage(`${config.bunner}`)  
    .setColor('#210852') /
        
        await channel.send({ content: `**__   <@&${config.admins}>  <@${i.user.id}>  يرجى اختيار المتجر المراد شرائه__**` , components: [row, row2] })
        await i.editReply({ content: `** تم فتح التذكرة - <#${channel.id}>**`, ephemeral: true })
      } break;
      case 'Meth-shop': {
          const logs = await client.channels.fetch(`${config.logs}`);
          let admins = i.guild.roles.cache.get(config.admins)
          const data = await db.get(`shop_credit_${i.member.id}`)
        if (data) return await i.reply({ content: `**لا يمكنك شراء متجرين في نفس الوقت.**`, ephemeral: true })
 
 await i.deferUpdate();
        await client.channels.cache.get(i.channel.id)?.send({
          content: `
**# - لشراء المتجر يرجى تحويل المبلغ الاتي :
# - __لديك ثلاث دقائق للتحويل__**
` }) 
                                
                    i.channel.send(`#credit ${setings.owner} ${setings.demon_tax}`)
        await db.set(`shop_credit_${i.member.id}`, i.member.id)

        const collectorFilter = m => m.author.bot === true;
          
        const collector = i.channel.createMessageCollector({ filter: collectorFilter, time: 180000 });
        collector.on('collect', async c => {
          if(c.content == `**:moneybag: | ${i.user.username}, has transferred \`$${setings.demon_notax}\` to <@!${setings.owner}> **`){
            collector.stop('DONE')
          }
        })

        collector.on('end', async (collected, reason) => {
          console.log(reason)
          if(reason === 'DONE'){
            const msg = await i.channel.send({ content : `\`-\` **<@${i.member.id}>رجاء قم بكتابة اسم المتجر.**
\`-\` **__لا يمكنك تغيير الاسم بعد كتابته.__**` })
            
            const collectorFilter = m => m.author.id === i.user.id;
            
            await i.channel.awaitMessages({ filter : collectorFilter, max : 1, time : 300000, errors : ['time'] })
              
   .then(async (m) => {
             await db.delete(`buy_shop_ticket_${i.member.id}`)
                   await db.delete(`shop_credit_${i.member.id}`)      
              const channel = await m.first().guild.channels.create({
                name : `${config.prefix}${m.first().content}`,
                type : ChannelType.GuildText,
                parent : setings.catejoty_demon,
                permissionOverwrites: [
        {
          id: i.user.id,
          allow: ['SendMessages','AttachFiles','MentionEveryone','ViewChannel']
        },
        {
          id: i.guild.roles.everyone,
          deny: ['SendMessages'],
          allow: ['ViewChannel']
        },
        {
          id: admins.id,
          allow: ['SendMessages','AttachFiles','ViewChannel']
        },
                    ],
              })
              
              
              
                
                let datecreated = `<t:${parseInt(Date.now() / 1000)}:R>`;
             await db.set(`shop_${channel.id}`, {
             owner: i.user.id,                 
             type: setings.demon_role,
             every: setings.demon_every,
             here: setings.demon_here,    
             shop: setings.demon_shop,
             date: datecreated
             })
            await db.set(`shop_${channel.id}.status`,"1") 
                
                

const embed2 = new EmbedBuilder()
              .setColor('0897f3')
              .setTitle('تم شراء المتجر')
              .setFields(
                { name : `تم انشاء متجر :`, value : `${channel.name}`, inline : true },
                { name : `نوعه :`, value : `${channel.parent.name}`, inline : true },
                { name : `بواسطة :`, value : `${i.user.username}`, inline : true },
                { name : `صاحب المتجر :`, value : `<@${i.user.id}>`, inline : true },
              )
        
              .setFooter({ text : 'Dev by : ali._developer' })
              const embed = new EmbedBuilder()
              .setColor('0897f3')
              .setTitle('تم انشاء المتجر')
              .setFields(
                { name : `تم انشاء متجر :`, value : `${channel.name}`, inline : true },
                { name : `نوعه :`, value : `${channel.parent.name}`, inline : true },
                { name : `بواسطة :`, value : `${i.user.username}`, inline : true },
                { name : `صاحب المتجر :`, value : `<@${i.user.id}>`, inline : true },
              )
        
              .setFooter({ text : 'Dev by : ali._developer' })
             const dnbuy = await client.channels.fetch(`${config.logsbuy}`);
  await channel.send({ content:`<@${i.user.id}>` ,embeds : [embed] })
  await dnbuy.send({ content:`<@${i.user.id}>` ,embeds : [embed2] })
                    i.channel.send(`** * تم إنشاء المتجر : <#${channel.id}>**`)
                
                const processEmbed = new EmbedBuilder()
          .setDescription("**Closing ticket in 5 seconds...**")
          .setColor("00ccff");
        await i.channel.send({ embeds: [processEmbed] });       
        setTimeout(() => {
          i.channel.delete();
        }, 7000);
                
                
            }).catch(async (err) => {
              console.log(err)
              msg.edit({ content : `**لم يتم كتابة اسم في الوقت المحدد.**` })

            })
          }
        })
        
      } break;
      case 'Celestial-shop': {
                    const logs = await client.channels.fetch(`${config.logs}`);
         let admins = i.guild.roles.cache.get(config.admins) 
          const data = await db.get(`shop_credit_${i.member.id}`)
        if (data) return await i.reply({ content: `**لا يمكنك شراء متجرين في نفس الوقت.**`, ephemeral: true })
        
        await i.deferUpdate();
        await client.channels.cache.get(i.channel.id)?.send({
          content: `- <@${i.member.id}>
**# - لشراء المتجر يرجى تحويل المبلغ الاتي :
# - __لديك ثلاث دقائق للتحويل__**
` })
                            
                    i.channel.send(`#credit ${setings.owner} ${setings.slayer_tax}`)
        await db.set(`shop_credit_${i.member.id}`, i.member.id)

        const collectorFilter = m => m.author.bot === true;
          
        const collector = i.channel.createMessageCollector({ filter: collectorFilter, time: 180000 });
        collector.on('collect', async c => {
   if(c.content == `**:moneybag: | ${i.user.username}, has transferred \`$${setings.slayer_notax}\` to <@!${setings.owner}> **`){
            collector.stop('DONE')
          }
        })

        collector.on('end', async (collected, reason) => {
          console.log(reason)
          if(reason === 'DONE'){
            const msg = await i.channel.send({ content : `\`-\` **<@${i.member.id}>رجاء قم بكتابة اسم المتجر.**
\`-\` **__لا يمكنك تغيير الاسم بعد كتابته.__**` })
            
            const collectorFilter = m => m.author.id === i.user.id;
            
            await i.channel.awaitMessages({ filter : collectorFilter, max : 1, time : 300000, errors : ['time'] })
            .then(async (m) => {
                                   await db.delete(`shop_credit_${i.member.id}`)       
                            await db.delete(`buy_shop_ticket_${i.member.id}`)
             const channel = await m.first().guild.channels.create({
                name : `${config.prefix}${m.first().content}`,
                type : ChannelType.GuildText,
                parent : setings.catejoty_slayer,
                permissionOverwrites:[
        {
          id: i.user.id,
          allow: ['SendMessages','AttachFiles','MentionEveryone','ViewChannel']
        },
        {
          id: i.guild.roles.everyone,
          deny: ['SendMessages'],
          allow: ['ViewChannel']
        },
        {
          id: admins.id,
          allow: ['SendMessages','AttachFiles','ViewChannel']
        },
                    ],
              })
             
             
           
             
             
              
            let datecreated = `<t:${parseInt(Date.now() / 1000)}:R>`;
             await db.set(`shop_${channel.id}`, {
             owner: i.user.id,                 
             type: setings.slayer_role,
             every: setings.slayer_every,
             here: setings.slayer_here,    
             shop: setings.slayer_shop,
             date: datecreated
             })
            await db.set(`shop_${channel.id}.status`,"1") 


              const embed2 = new EmbedBuilder()
              .setColor('0897f3')
              .setTitle('تم شراء المتجر')
              .setFields(
                { name : `تم انشاء متجر :`, value : `${channel.name}`, inline : true },
                { name : `نوعه :`, value : `${channel.parent.name}`, inline : true },
                { name : `بواسطة :`, value : `${i.user.username}`, inline : true },
                { name : `صاحب المتجر :`, value : `<@${i.user.id}>`, inline : true },
              )
              .setFooter({ text : 'Dev by : ali._developer' })
                
              i.channel.send({ content : `<#${channel.id}>`})
              const embed = new EmbedBuilder()
              .setColor('0897f3')
              .setTitle('تم انشاء المتجر')
              .setFields(
                { name : `تم انشاء متجر :`, value : `${channel.name}`, inline : true },
                { name : `نوعه :`, value : `${channel.parent.name}`, inline : true },
                { name : `بواسطة :`, value : `${i.user.username}`, inline : true },
                { name : `صاحب المتجر :`, value : `<@${i.user.id}>`, inline : true },
              )
        
              .setFooter({ text : 'Dev by : ali._developer' })
              const dnbuy = await client.channels.fetch(`${config.logsbuy}`);
              await channel.send({ content:`<@${i.user.id}>` ,embeds : [embed] })
              await dnbuy.send({ content:`<@${i.user.id}>` ,embeds : [embed] })
                      i.channel.send(`** * تم إنشاء المتجر : <#${channel.id}>**`)

 const processEmbed = new EmbedBuilder()
          .setDescription("**Closing ticket in 5 seconds...**")
          .setColor("00ccff");
        await i.channel.send({ embeds: [processEmbed] });       
        setTimeout(() => {
          i.channel.delete();
        }, 7000);
                
                
                
            }).catch(async (err) => {
              console.log(err)
              msg.edit({ content : `**لم يتم كتابة اسم في الوقت المحدد.**` })

            })
          }
        })
      } break;
      case 'Demonlk-shop': {
                    const logs = await client.channels.fetch(`${config.logs}`);
          let admins = i.guild.roles.cache.get(config.admins)
          const data = await db.get(`shop_credit_${i.member.id}`)
        if (data) return await i.reply({ content: `**لا يمكنك شراء متجرين في نفس الوقت.**`, ephemeral: true })
        
          
        await i.deferUpdate();
        await client.channels.cache.get(i.channel.id)?.send({
          content: `- <@${i.member.id}>
**# - لشراء المتجر يرجى تحويل المبلغ الاتي :
# - __لديك ثلاث دقائق للتحويل__**
` })
                                
                    i.channel.send(`#credit ${setings.owner} ${setings.ultra_tax}`)
        await db.set(`shop_credit_${i.member.id}`, i.member.id)

        const collectorFilter = m => m.author.bot === true;
          
        const collector = i.channel.createMessageCollector({ filter: collectorFilter, time: 180000 });
        collector.on('collect', async c => {
          if(c.content == `**:moneybag: | ${i.user.username}, has transferred \`$${setings.ultra_notax}\` to <@!${setings.owner}> **`){
            collector.stop('DONE')
          }
        })

        collector.on('end', async (collected, reason) => {
          console.log(reason)
          if(reason === 'DONE'){
            const msg = await i.channel.send({ content : `\`-\` **<@${i.member.id}>رجاء قم بكتابة اسم المتجر.**
\`-\` **__لا يمكنك تغيير الاسم بعد كتابته.__**` })
            
            const collectorFilter = m => m.author.id === i.user.id;
            
            await i.channel.awaitMessages({ filter : collectorFilter, max : 1, time : 300000, errors : ['time'] })
            .then(async (m) => { 
                                   await db.delete(`shop_credit_${i.member.id}`)       
                            await db.delete(`buy_shop_ticket_${i.member.id}`)
             const channel = await m.first().guild.channels.create({
                name : `${config.prefix}${m.first().content}`,
                type : ChannelType.GuildText,
                parent : setings.catejoty_ultra,
                permissionOverwrites: [
        {
          id: i.user.id,
          allow: ['SendMessages','AttachFiles','MentionEveryone','ViewChannel']
        },
        {
          id: i.guild.roles.everyone,
          deny: ['SendMessages'],
          allow: ['ViewChannel']
        },
        {
          id: admins.id,
          allow: ['SendMessages','AttachFiles','ViewChannel']
        },
                    ],
              })

             
          
             
             
             
             
             
             
           let datecreated = `<t:${parseInt(Date.now() / 1000)}:R>`;
             await db.set(`shop_${channel.id}`, {
             owner: i.user.id,                 
             type: setings.ultra_role,
             every: setings.ultra_every,
             here: setings.ultra_here,    
             shop: setings.ultra_shop,
             date: datecreated
             })
            await db.set(`shop_${channel.id}.status`,"1") 


              
              
              const embed2 = new EmbedBuilder()
              .setColor('0897f3')
              .setTitle('تم شراء المتجر')
              .setFields(
                { name : `تم انشاء متجر :`, value : `${channel.name}`, inline : true },
                { name : `نوعه :`, value : `${channel.parent.name}`, inline : true },
                { name : `بواسطة :`, value : `${i.user.username}`, inline : true },
                { name : `صاحب المتجر :`, value : `<@${i.user.id}>`, inline : true },
              )
              .setFooter({ text : 'Dev by : ali._developer' })
                
              i.channel.send({ content : `<#${channel.id}>`})
              const embed = new EmbedBuilder()
              .setColor('0897f3')
              .setTitle('تم انشاء المتجر')
              .setFields(
                { name : `تم انشاء متجر :`, value : `${channel.name}`, inline : true },
                { name : `نوعه :`, value : `${channel.parent.name}`, inline : true },
                { name : `بواسطة :`, value : `${i.user.username}`, inline : true },
                { name : `صاحب المتجر :`, value : `<@${i.user.id}>`, inline : true },
              )
        
              .setFooter({ text : 'Dev by : ali._developer' })
              const dnbuy = await client.channels.fetch(`${config.logsbuy}`);
              await channel.send({ content:`<@${i.user.id}>` ,embeds : [embed] })
              await dnbuy.send({ content:`<@${i.user.id}>` ,embeds : [embed] })
   
                    i.channel.send(`** * تم إنشاء المتجر : <#${channel.id}>**`)
                
                const processEmbed = new EmbedBuilder()
          .setDescription("**Closing ticket in 5 seconds...**")
          .setColor("00ccff");
        await i.channel.send({ embeds: [processEmbed] });       
        setTimeout(() => {
          i.channel.delete();
        }, 7000);
                
                
            }).catch(async (err) => {
              console.log(err)
              msg.edit({ content : `**لم يتم كتابة اسم في الوقت المحدد.**` })

            })
          }
        })
      } break;
      case 'Prime-shop': {
                    const logs = await client.channels.fetch(`${config.logs}`);
          let admins = i.guild.roles.cache.get(config.admins)
          const data = await db.get(`shop_credit_${i.member.id}`)
        if (data) return await i.reply({ content: `**لا يمكنك شراء متجرين في نفس الوقت.**`, ephemeral: true })
        
        await i.deferUpdate();
        await client.channels.cache.get(i.channel.id)?.send({
          content: `- <@${i.member.id}>
**# - لشراء المتجر يرجى تحويل المبلغ الاتي :
# - __لديك ثلاث دقائق للتحويل__**
` })
                                
                    i.channel.send(`#credit ${setings.owner} ${setings.king_tax}`)
        await db.set(`shop_credit_${i.member.id}`, i.member.id)

        const collectorFilter = m => m.author.bot === true;
          
        const collector = i.channel.createMessageCollector({ filter: collectorFilter, time: 180000 });
        collector.on('collect', async c => {
          if(c.content == `**:moneybag: | ${i.user.username}, has transferred \`$${setings.king_notax}\` to <@!${setings.owner}> **`){
            collector.stop('DONE')
          }
        })

        collector.on('end', async (collected, reason) => {
          console.log(reason)
          if(reason === 'DONE'){
            const msg = await i.channel.send({ content : `\`-\` **<@${i.member.id}>رجاء قم بكتابة اسم المتجر.**
\`-\` **__لا يمكنك تغيير الاسم بعد كتابته.__**` })
            
            const collectorFilter = m => m.author.id === i.user.id;
            
            await i.channel.awaitMessages({ filter : collectorFilter, max : 1, time : 300000, errors : ['time'] })
            .then(async (m) => {
                                   await db.delete(`shop_credit_${i.member.id}`)       
                            await db.delete(`buy_shop_ticket_${i.member.id}`)
             const channel = await m.first().guild.channels.create({
                name : `${config.prefix}${m.first().content}`,
                type : ChannelType.GuildText,
                parent : setings.catejoty_king,
                permissionOverwrites:[
        {
          id: i.user.id,
          allow: ['SendMessages','AttachFiles','MentionEveryone','ViewChannel']
        },
        {
          id: i.guild.roles.everyone,
          deny: ['SendMessages'],
          allow: ['ViewChannel']
        },
        {
          id: admins.id,
          allow: ['SendMessages','AttachFiles','ViewChannel']
        },
                    ],
              })

             
             
             
         
            let datecreated = `<t:${parseInt(Date.now() / 1000)}:R>`;
             await db.set(`shop_${channel.id}`, {
             owner: i.user.id,                 
             type: setings.king_role,
             every: setings.king_every,
             here: setings.king_here,    
             shop: setings.king_shop,
             date: datecreated
             })
            await db.set(`shop_${channel.id}.status`,"1") 
                
                


              
              
              const embed2 = new EmbedBuilder()
              .setColor('0897f3')
              .setTitle('تم شراء المتجر')
              .setFields(
                { name : `تم انشاء متجر :`, value : `${channel.name}`, inline : true },
                { name : `نوعه :`, value : `${channel.parent.name}`, inline : true },
                { name : `بواسطة :`, value : `${i.user.username}`, inline : true },
                { name : `صاحب المتجر :`, value : `<@${i.user.id}>`, inline : true },
              )
              .setFooter({ text : 'Dev by : ali._developer' })
                
              i.channel.send({ content : `<#${channel.id}>`})
              const embed = new EmbedBuilder()
              .setColor('0897f3')
              .setTitle('تم انشاء المتجر')
              .setFields(
                { name : `تم انشاء متجر :`, value : `${channel.name}`, inline : true },
                { name : `نوعه :`, value : `${channel.parent.name}`, inline : true },
                { name : `بواسطة :`, value : `${i.user.username}`, inline : true },
                { name : `صاحب المتجر :`, value : `<@${i.user.id}>`, inline : true },
              )
        
              .setFooter({ text : 'Dev by : ali._developer' })
              const dnbuy = await client.channels.fetch(`${config.logsbuy}`);
              await channel.send({ content:`<@${i.user.id}>` ,embeds : [embed] })
              await dnbuy.send({ content:`<@${i.user.id}>` ,embeds : [embed] })

                    i.channel.send(`** * تم إنشاء المتجر : <#${channel.id}>**`)
const processEmbed = new EmbedBuilder()
          .setDescription("**Closing ticket in 5 seconds...**")
          .setColor("00ccff");
        await i.channel.send({ embeds: [processEmbed] });       
        setTimeout(() => {
          i.channel.delete();
        }, 7000);

                
                
                
            }).catch(async (err) => {
              console.log(err)
              msg.edit({ content : `**لم يتم كتابة اسم في الوقت المحدد.**` })

            })
          }
        })
      } break;
      case 'Super-shop': {
                    const logs = await client.channels.fetch(`${config.logs}`);
          let admins = i.guild.roles.cache.get(config.admins)
          const data = await db.get(`shop_credit_${i.member.id}`)
        if (data) return await i.reply({ content: `**لا يمكنك شراء متجرين في نفس الوقت.**`, ephemeral: true })
        await i.deferUpdate();
       await client.channels.cache.get(i.channel.id)?.send({
         content: `- <@${i.member.id}>
**# - لشراء المتجر يرجى تحويل المبلغ الاتي :
# - __لديك ثلاث دقائق للتحويل__**
` })
                                
                    i.channel.send(`#credit ${setings.owner} ${setings.krusaki_tax}`)
        await db.set(`shop_credit_${i.member.id}`, i.member.id)
          

        const collectorFilter = m => m.author.bot === true;
          
        const collector = i.channel.createMessageCollector({ filter: collectorFilter, time: 180000 });
        collector.on('collect', async c => {
          if(c.content == `**:moneybag: | ${i.user.username}, has transferred \`$${setings.krusaki_notax}\` to <@!${setings.owner}> **`){
            collector.stop('DONE')
          }
        })

       collector.on('end', async (collected, reason) => {
          console.log(reason)
         if(reason === 'DONE'){
            const msg = await i.channel.send({ content : `\`-\` **<@${i.member.id}>رجاء قم بكتابة اسم المتجر.**
//  \`-\` **__لا يمكنك تغيير الاسم بعد كتابته.__**` })
            
            const collectorFilter = m => m.author.id === i.user.id;
            
           await i.channel.awaitMessages({ filter : collectorFilter, max : 1, time : 300000, errors : ['time'] })
            .then(async (m) => {
                                  await db.delete(`shop_credit_${i.member.id}`)       
                            await db.delete(`buy_shop_ticket_${i.member.id}`)
             const channel = await m.first().guild.channels.create({
                name : `${config.prefix}${m.first().content}`,
               type : ChannelType.GuildText,
               parent : setings.catejoty_krusaki,
                permissionOverwrites:  [
        {
          id: i.user.id,
          allow: ['SendMessages','AttachFiles','MentionEveryone','ViewChannel']
        },
        {
          id: i.guild.roles.everyone,
          deny: ['SendMessages'],
          allow: ['ViewChannel']
        },
        {
          id: admins.id,
          allow: ['SendMessages','AttachFiles','ViewChannel']
        },
                    ],
              })
             
            let datecreated = `<t:${parseInt(Date.now() / 1000)}:R>`;
             await db.set(`shop_${channel.id}`, {
             owner: i.user.id,                 
             type: setings.krusaki_role,
             every: setings.krusaki_every,
             here: setings.krusaki_here,    
             shop: setings.krusaki_shop,
             date: datecreated
             })
            await db.set(`shop_${channel.id}.status`,"1") 
              
               
               
              const embed2 = new EmbedBuilder()
              .setColor('0897f3')
              .setTitle('تم شراء المتجر')
              .setFields(
                { name : `تم انشاء متجر :`, value : `${channel.name}`, inline : true },
                { name : `نوعه :`, value : `${channel.parent.name}`, inline : true },
                { name : `بواسطة :`, value : `${i.user.username}`, inline : true },
                { name : `صاحب المتجر :`, value : `<@${i.user.id}>`, inline : true },
              )
              .setFooter({ text : 'Dev by : ali._developer' })
                
              i.channel.send({ content : `<#${channel.id}>`})
              const embed = new EmbedBuilder()
              .setColor('0897f3')
              .setTitle('تم انشاء المتجر')
              .setFields(
                { name : `تم انشاء متجر :`, value : `${channel.name}`, inline : true },
                { name : `نوعه :`, value : `${channel.parent.name}`, inline : true },
                { name : `بواسطة :`, value : `${i.user.username}`, inline : true },
                { name : `صاحب المتجر :`, value : `<@${i.user.id}>`, inline : true },
              )
        
              .setFooter({ text : 'Dev by : ali._developer' })
              const dnbuy = await client.channels.fetch(`${config.logsbuy}`);
              await channel.send({ content:`<@${i.user.id}>` ,embeds : [embed] })
              await dnbuy.send({ content:`<@${i.user.id}>` ,embeds : [embed] })

                    i.channel.send(`** * تم إنشاء المتجر : <#${channel.id}>**`)
                const processEmbed = new EmbedBuilder()
          .setDescription("**Closing ticket in 5 seconds...**")
          .setColor("00ccff");
        await i.channel.send({ embeds: [processEmbed] });       
        setTimeout(() => {
          i.channel.delete();
        }, 7000);
               
               
            }).catch(async (err) => {
              console.log(err)
              msg.edit({ content : `**لم يتم كتابة اسم في الوقت المحدد.**` })

            })
          }
        })
      } break;
           case 'yesclose': {     
        
                           await db.delete(`shop_credit_${i.member.id}`)       
         await db.delete(`buy_shop_ticket_${i.member.id}`)
        const processEmbed = new EmbedBuilder()
          .setDescription("**Closing ticket in 5 seconds...**")
          .setColor("00ccff");
        await i.reply({ embeds: [processEmbed] });       
        setTimeout(() => {
          i.channel.delete();
        }, 7000);   
          } break;
      case 'partner': {
                const data = await db.get(`shop_${i.channel.id}`)
        if (i.user.id === data.owner) { 
        const modal = new ModalBuilder()
          .setCustomId('partner_modal')
          .setTitle('اضافة شريك');
        const partnerId = new TextInputBuilder()
          .setCustomId('partnerId')
          .setLabel('ايدي الشريك')
          .setStyle(TextInputStyle.Short)
          .setRequired(true);
        const firstActionRow = new ActionRowBuilder().addComponents(partnerId);
        modal.addComponents(firstActionRow);
        await i.showModal(modal);
          } else {
       const embed = new EmbedBuilder()
       .setColor('Red')
      .setTitle('Not Shop Owner')
       .setDescription(`You are not the owner of the shop. the owner is <@${data.owner || 'Not found in the database'}>` )
       await i.reply({ embeds: [embed], ephemeral: true });
        }
} break;
case "Support-ticket": {
  let Spportadmins = i.guild.roles.cache.get(config.Spportadmins);

  const Supportdata = await db.get(`Support_ti1cket_${i.member.id}_${i.guild.id}`);
  if (Supportdata) {
    await i.reply({ content: `لـديـك تـكـت بـ الفـعـل : <#${Supportdata.channelId}>`, ephemeral: true });
    return;
  }

  await i.deferReply({ ephemeral: true });
  const channel = await i.guild.channels.create({
    name: `Ticket-${i.user.tag}`,
    type: ChannelType.GuildText,
    parent: `${config.Supportcat}`,
    permissionOverwrites: [
      {
        id: i.user.id,
        allow: [PermissionsBitField.Flags.SendMessages, PermissionsBitField.Flags.EmbedLinks, PermissionsBitField.Flags.AttachFiles, PermissionsBitField.Flags.ViewChannel]
      },
      {
        id: Spportadmins.id,
        allow: [PermissionsBitField.Flags.SendMessages, PermissionsBitField.Flags.MentionEveryone, PermissionsBitField.Flags.EmbedLinks, PermissionsBitField.Flags.AttachFiles, PermissionsBitField.Flags.ViewChannel]
      },
      {
        id: i.guild.roles.everyone.id,
        deny: [PermissionsBitField.Flags.SendMessages, PermissionsBitField.Flags.ViewChannel]
      },
    ],
  });

  await db.set(`Support_ti1cket_${i.member.id}_${i.guild.id}`, {
    userId: i.member.id,
    channelId: channel.id,
    guildId: i.guild.id, // إضافة معرف الخادم
  });

  const row = new ActionRowBuilder()
    .addComponents(
      new ButtonBuilder()
        .setCustomId("claimss")
        .setLabel("استلام التكت")
        .setStyle(ButtonStyle.Secondary)
        .setEmoji('<a:zz:1371237970337595474>'),
    )
    .addComponents(
      new ButtonBuilder()
        .setCustomId("addUser")
        .setLabel("إضافة شخص")
        .setStyle(ButtonStyle.Secondary)
        .setEmoji('<a:zz:1371237970337595474>'),
    )
    .addComponents(
      new ButtonBuilder()
        .setCustomId("removeUser")
        .setLabel("حذف شخص")
        .setStyle(ButtonStyle.Secondary)
        .setEmoji('<a:zz:1371237970337595474>'),
    )
    .addComponents(
      new ButtonBuilder()
        .setCustomId("changeName")
        .setLabel("تغيير اسم التكت")
        .setStyle(ButtonStyle.Secondary)
        .setEmoji('<a:zz:1371237970337595474>'),
    )
    .addComponents(
      new ButtonBuilder()
        .setCustomId("Supportclose")
        .setLabel("اغلاق التكت")
        .setStyle(ButtonStyle.Danger)
        .setEmoji("<a:zz:1371237970337595474>"),
    );

  const Supportimage = config.Supportimage;
  await channel.send({
    content: `<@${i.user.id}> <@&${config.Spportadmins}>`,
    embeds: [
      {
        title: ` ** الدعم الفني** `,
        description: `**__اهلا بكم بتكت الدعم الفني يرجى انتظار رد الاداره و عدم المنشن و نعتذر عن التاخير اذا كان فيه __**`,
        author: {
          name: `${i.guild.name}`,
          icon_url: i.guild.iconURL({ size: 1024 }),
        },
        image: {
          url: `${Supportimage}`
        },
        footer: {
          text: `By bh.x7.`,
        },
        timestamp: new Date(),
      }
    ],
    components: [row],
  });

  const line = config.Line;
  await i.editReply({
    content: `**__ تم انشاء تذكرتك بنجاح : <#${channel.id}> ,  __. **`,
    ephemeral: true,
  });
} break;

case 'Supportclose': {
  const Supportdata = await db.get(`Support_ti1cket_${i.member.id}_${i.guild.id}`);

  await db.delete(`Support_ti1cket_${i.member.id}_${i.guild.id}`);
  const processEmbed = new EmbedBuilder()
    .setDescription("**Closing ticket in 5 seconds...**")
    .setColor("00ccff");
  await i.reply({ embeds: [processEmbed] });
  setTimeout(() => {
    i.channel.delete();
  }, 5000);
} break;
case 'claimss': {
  const embode22 = new EmbedBuilder()
    .setAuthor({ name: i.guild.name , iconURL: i.guild.iconURL() }) 
    .setFooter({ text: i.guild.name , iconURL: i.guild.iconURL() }) 
    .setThumbnail(i.guild.iconURL())
    .setTitle(`تكت مستلم`)
    .setDescription(`**__
تـم استـلام التـكت من قبل ${i.user}
يـرجـى ارسـال مشكلتـك مـع التفـاصيـل وان شـاء الله بنقدر نساعدكم
__**`)
    .setImage(`${config.Supportimage}`)  
    .setColor('#210852');

 if (!i.member.roles.cache.has(config.Spportadmins)) {
    await i.reply({ content: "لا تملك الصلاحيات لاستخدام هذا الزر.", ephemeral: true });
    return;
  }
  await i.reply({ embeds: [embode22] });
} break;

case 'addUser': {
  if (!i.member.roles.cache.has(config.Spportadmins)) {
    await i.reply({ content: "لا تملك الصلاحيات لاستخدام هذا الزر.", ephemeral: true });
    return;
  }
  await i.reply({ content: "يرجى منشن الشخص أو إرسال معرفه لإضافته للتكت.", ephemeral: true });

  const filter = response => response.author.id === i.user.id;
  const collector = i.channel.createMessageCollector({ filter, max: 1, time: 60000 });

  collector.on('collect', async response => {
    const memberId = response.mentions.users.first()?.id || response.content;
    const member = i.guild.members.cache.get(memberId);
    if (!member) {
      await response.reply({ content: "لم يتم العثور على العضو. يرجى المحاولة مرة أخرى.", ephemeral: true });
      return;
    }
    await i.channel.permissionOverwrites.create(member, {
      SendMessages: true,
      ViewChannel: true,
      EmbedLinks: true,
      AttachFiles: true
    });
    await response.reply({ content: `تمت إضافة ${member.user.tag} إلى التكت.`, ephemeral: true });
    await i.channel.send(`<@${member.id}> تمت إضافتك إلى التكت.`);
  });

  collector.on('end', collected => {
    if (collected.size === 0) {
      i.followUp({ content: "لم يتم استلام أي رد. عملية إضافة العضو ملغية.", ephemeral: true });
    }
  });
} break;

case 'removeUser': {
  if (!i.member.roles.cache.has(config.Spportadmins)) {
    await i.reply({ content: "لا تملك الصلاحيات لاستخدام هذا الزر.", ephemeral: true });
    return;
  }
  await i.reply({ content: "يرجى منشن الشخص أو إرسال معرفه لإزالته من التكت.", ephemeral: true });

  const filter = response => response.author.id === i.user.id;
  const collector = i.channel.createMessageCollector({ filter, max: 1, time: 60000 });

  collector.on('collect', async response => {
    const memberId = response.mentions.users.first()?.id || response.content;
    const member = i.guild.members.cache.get(memberId);
    if (!member) {
      await response.reply({ content: "لم يتم العثور على العضو. يرجى المحاولة مرة أخرى.", ephemeral: true });
      return;
    }
    await i.channel.permissionOverwrites.delete(member);
    await response.reply({ content: `تمت إزالة ${member.user.tag} من التكت.`, ephemeral: true });
    await i.channel.send(`<@${member.id}> تمت إزالتك من التكت.`);
  });

  collector.on('end', collected => {
    if (collected.size === 0) {
      i.followUp({ content: "لم يتم استلام أي رد. عملية إزالة العضو ملغية.", ephemeral: true });
    }
  });
} break;

case 'changeName': {
  if (!i.member.roles.cache.has(config.Spportadmins)) {
    await i.reply({ content: "لا تملك الصلاحيات لاستخدام هذا الزر.", ephemeral: true });
    return;
  }
  await i.reply({ content: "يرجى إرسال الاسم الجديد للتكت.", ephemeral: true });

  const filter = response => response.author.id === i.user.id;
  const collector = i.channel.createMessageCollector({ filter, max: 1, time: 60000 });

  collector.on('collect', async response => {
    const newName = response.content;
    await i.channel.setName(newName);
    await response.reply({ content: `تم تغيير اسم التكت إلى ${newName}.`, ephemeral: true });
  });

  collector.on('end', collected => {
    if (collected.size === 0) {
      i.followUp({ content: "لم يتم استلام أي رد. عملية تغيير الاسم ملغية.", ephemeral: true });
    }
  });
} break;

case "scam": {
  let scamadmins = i.guild.roles.cache.get(config.scamadmins);
  const scamdata = await db.get(`scam_ticket_${i.member.id}_${i.guild.id}`);
  if (scamdata) {
    await i.reply({ content: `لـديـك تـكـت بـ الفـعـل : <#${scamdata.channelId}>`, ephemeral: true });
    return;
  }
  await i.deferReply({ ephemeral: true });
  const channel = await i.guild.channels.create({
    name: `scam-Ticket-${i.user.tag}`,
    type: ChannelType.GuildText,
    parent: `${config.scamcat}`,
    permissionOverwrites: [
      {
        id: i.user.id,
        allow: ['SendMessages', 'EmbedLinks', 'AttachFiles', 'ViewChannel']
      },
      {
        id: scamadmins.id,
        allow: ['SendMessages', 'MentionEveryone', 'EmbedLinks', 'AttachFiles', 'ViewChannel']
      },
      {
        id: i.guild.roles.everyone.id,
        deny: ['SendMessages', 'ViewChannel']
      },
    ],
  });
  await db.set(`scam_ticket_${i.member.id}_${i.guild.id}`, {
    userId: i.member.id,
    channelId: channel.id,
    guildId: i.guild.id,
  });

  const row = new ActionRowBuilder()
    .addComponents(
      new ButtonBuilder()
        .setCustomId("claiming")
        .setLabel("استلام التكت")
        .setStyle(ButtonStyle.Secondary)
        .setEmoji('<a:zz:1371237970337595474>'),
    )
    .addComponents(
      new ButtonBuilder()
        .setCustomId("addScamUser")
        .setLabel("إضافة شخص")
        .setStyle(ButtonStyle.Secondary)
        .setEmoji('<a:zz:1371237970337595474>'),
    )
    .addComponents(
      new ButtonBuilder()
        .setCustomId("removeScamUser")
        .setLabel("حذف شخص")
        .setStyle(ButtonStyle.Secondary)
        .setEmoji('<a:zz:1371237970337595474>'),
    )
    .addComponents(
      new ButtonBuilder()
        .setCustomId("changeScamName")
        .setLabel("تغيير اسم التكت")
        .setStyle(ButtonStyle.Secondary)
        .setEmoji('<a:zz:1371237970337595474>'),
    )
    .addComponents(
      new ButtonBuilder()
        .setCustomId("close-sca")
        .setLabel("اغلاق التكت")
        .setStyle(ButtonStyle.Danger)
        .setEmoji('🔒'),
    );

  const scamimage = config.scamimage;
  await channel.send({
    content: `<@${i.user.id}> <@&${config.scamadmins}>`,
    embeds: [
      {
        title: ` **تشهير نصاب** `,
        description: `**__ يرجى ارسال التالي: ايدي النصاب القصه وش سرق __**`,
        author: {
          name: `${i.guild.name}`,
          icon_url: i.guild.iconURL({ size: 1024 }),
        },
        image: {
          url: `${scamimage}`
        },
        footer: {
          text: `By ali._developer`,
        },
        timestamp: new Date(),
      }
    ],
    components: [row],
  });

  await i.editReply({
    content: `**__ تم انشاء تذكرتك بنجاح : <#${channel.id}> __. **`,
    ephemeral: true,
  });
} break;

case 'claiming': {
  const embode22 = new EmbedBuilder()
    .setAuthor({ name: i.guild.name , iconURL: i.guild.iconURL() }) 
    .setFooter({ text: i.guild.name , iconURL: i.guild.iconURL() }) 
    .setThumbnail(i.guild.iconURL())
    .setTitle(`تكت مستلم`)
    .setDescription(`**__
تـم استـلام التـكت من قبل ${i.user}
يـرجـى ارسـال مشكلتـك مـع التفـاصيـل وان شـاء الله بنقدر نساعدكم
__**`)
    .setImage(`${config.scamimage}`)  
    .setColor('#210852');

  if (!i.member.roles.cache.has(config.scamadmins)) {
    await i.reply({ content: "لا تملك الصلاحيات لاستخدام هذا الزر.", ephemeral: true });
    return;
  }
  await i.reply({ embeds: [embode22] });
} break;

case 'close-sca': {
  await db.delete(`scam_ticket_${i.member.id}_${i.guild.id}`);
  const processEmbed = new EmbedBuilder()
    .setDescription("**Closing ticket in 5 seconds...**")
    .setColor("00ccff");
  await i.reply({ embeds: [processEmbed] });
  setTimeout(() => {
    i.channel.delete();
  }, 7000);
} break;

case 'addScamUser': {
  if (!i.member.roles.cache.has(config.scamadmins)) {
    await i.reply({ content: "لا تملك الصلاحيات لاستخدام هذا الزر.", ephemeral: true });
    return;
  }
  await i.reply({ content: "يرجى منشن الشخص أو إرسال معرفه لإضافته للتكت.", ephemeral: true });

  const filter = response => response.author.id === i.user.id;
  const collector = i.channel.createMessageCollector({ filter, max: 1, time: 60000 });

  collector.on('collect', async response => {
    const memberId = response.mentions.users.first()?.id || response.content;
    const member = i.guild.members.cache.get(memberId);
    if (!member) {
      await response.reply({ content: "لم يتم العثور على العضو. يرجى المحاولة مرة أخرى.", ephemeral: true });
      return;
    }
    await i.channel.permissionOverwrites.create(member, {
      SendMessages: true,
      ViewChannel: true,
      EmbedLinks: true,
      AttachFiles: true
    });
    await response.reply({ content: `تمت إضافة ${member.user.tag} إلى التكت.`, ephemeral: true });
    await i.channel.send(`<@${member.id}> تمت إضافتك إلى التكت.`);
  });

  collector.on('end', collected => {
    if (collected.size === 0) {
      i.followUp({ content: "لم يتم استلام أي رد. عملية إضافة العضو ملغية.", ephemeral: true });
    }
  });
} break;

case 'removeScamUser': {
  if (!i.member.roles.cache.has(config.scamadmins)) {
    await i.reply({ content: "لا تملك الصلاحيات لاستخدام هذا الزر.", ephemeral: true });
    return;
  }
  await i.reply({ content: "يرجى منشن الشخص أو إرسال معرفه لإزالته من التكت.", ephemeral: true });

  const filter = response => response.author.id === i.user.id;
  const collector = i.channel.createMessageCollector({ filter, max: 1, time: 60000 });

  collector.on('collect', async response => {
    const memberId = response.mentions.users.first()?.id || response.content;
    const member = i.guild.members.cache.get(memberId);
    if (!member) {
      await response.reply({ content: "لم يتم العثور على العضو. يرجى المحاولة مرة أخرى.", ephemeral: true });
      return;
    }
    await i.channel.permissionOverwrites.delete(member);
    await response.reply({ content: `تمت إزالة ${member.user.tag} من التكت.`, ephemeral: true });
    await i.channel.send(`<@${member.id}> تمت إزالتك من التكت.`);
  });

  collector.on('end', collected => {
    if (collected.size === 0) {
      i.followUp({ content: "لم يتم استلام أي رد. عملية إزالة العضو ملغية.", ephemeral: true });
    }
  });
} break;

case 'changeScamName': {
  if (!i.member.roles.cache.has(config.scamadmins)) {
    await i.reply({ content: "لا تملك الصلاحيات لاستخدام هذا الزر.", ephemeral: true });
    return;
  }
  await i.reply({ content: "يرجى إرسال الاسم الجديد للتكت.", ephemeral: true });

  const filter = response => response.author.id === i.user.id;
  const collector = i.channel.createMessageCollector({ filter, max: 1, time: 60000 });

  collector.on('collect', async response => {
    const newName = response.content;
    await i.channel.setName(newName);
    await response.reply({ content: `تم تغيير اسم التكت إلى ${newName}.`, ephemeral: true });
  });

  collector.on('end', collected => {
    if (collected.size === 0) {
      i.followUp({ content: "لم يتم استلام أي رد. عملية تغيير الاسم ملغية.", ephemeral: true });
    }
  });
} break;
                     case "buy-action": {
         let Actionadmins = i.guild.roles.cache.get(config.Actionadmins)
         const auctiondata = await db.get(`auction_ticket_${i.member.id}`);
         if (auctiondata) {
           await i.reply({ content : `لـديـك تـكـت بـ الفـعـل : <#${auctiondata.channelId}>` , ephemeral: true })
           return;
         }
        await i.deferReply({ephemeral: true});
                  const channel = await i.guild.channels.create({
                    name: `auction_${i.user.tag}`,
                    type: ChannelType.GuildText,
                    parent: `${config.Auctioncat}`,
                 permissionOverwrites: [
        {
          id: i.user.id,
          allow: ['SendMessages','EmbedLinks','AttachFiles','ViewChannel']
        },
        {
          id: i.guild.roles.everyone,
          deny: ['SendMessages'],
          deny: ['ViewChannel']
        },
        {
          id: Actionadmins.id,
          allow: ['SendMessages','MentionEveryone','EmbedLinks','AttachFiles','ViewChannel']
        },
                    ],
                  });
                  await db.set(`auction_ticket_${i.member.id}`, {
                    userId: i.member.id,
                    channelId: channel.id,
                  });
                  const row = new ActionRowBuilder()
                    .addComponents(
                      new ButtonBuilder()
                        .setCustomId("every-auction")
                        .setLabel("مــنـشـن ايـفـري")
                        .setStyle(ButtonStyle.Success)
                       .setEmoji('<a:Blue_star:1371238361787797575>'),
                    )
                    .addComponents(
                      new ButtonBuilder()
                        .setCustomId("here-auction")
                        .setLabel("مـنـشـن هـيـر")
                        .setStyle(ButtonStyle.Success)
                       .setEmoji('<a:gray_stars:1371241530047856720>'), 
                    )
                      .addComponents(
                      new ButtonBuilder()
                        .setCustomId("mzad-mention")
                        .setLabel("مـنـشـن مزاد")
                        .setStyle(ButtonStyle.Success)
                       .setEmoji('<a:GreenOscarstar:1371238413222805586>'),                       
                    )
                    .addComponents(
                      new ButtonBuilder()
                        .setCustomId("claim-auction")
                        .setLabel("استلام التكت")
                        .setStyle(ButtonStyle.Success)
                       .setEmoji('<a:zz:1371237970337595474>'),
                        ) 
                      .addComponents(
                      new ButtonBuilder()
                        .setCustomId("auctionclose")
                        .setLabel("اغلاق التكت")
                        .setStyle(ButtonStyle.Danger)
                        .setEmoji("🔒"),
                    );
         const Auctionimage = config.Auctionimage;
                  await channel.send({
                      embeds: [
                       {
                         title: ` ** تـكـت مزاد ** `,
                         description: `# اسعار المزاد ${i.guild.name}
**__
## -منشن ايفري
 - ${config.tax_everyone_auction}
## - منشن هير
 - ${config.tax_here_auction}
## - منشن مزاد
 - ${config.tax_mzad_auction}__**`,
                         author: {
                           name: `${i.guild.name}`,
                           icon_url: i.guild.iconURL({ size: 1024 }),
                         },
                         image: {                    
                           url: `${Auctionimage}` 
                         },
                         footer: {
                           text: `Dev by ali._developer`,
                         },
                         timestamp: new Date(),
                       }
                       ],
                    components: [row],
                  });
                  const line = config.Line;
                  await i.editReply({
                    content: `**__ تم انشاء تذكرتك بنجاح : <#${channel.id}> ,  __. **`,
                    ephemeral: true,
                  });
       } break;
                         case 'auctionclose': {     
                           await db.delete(`auction_credit_${i.member.id}`)       
         await db.delete(`auction_ticket_${i.member.id}`)
        const processEmbed = new EmbedBuilder()
          .setDescription("**Closing ticket in 5 seconds...**")
          .setColor("00ccff");
        await i.reply({ embeds: [processEmbed] });       
        setTimeout(() => {
          i.channel.delete();
        }, 7000);   
          } break;
                    const logauction = await client.channels.cache.get(`${config.logs}`);
           case "every-auction": {
const data = await db.get(`auction_credit_${i.member.id}`);
    if (data) {
                return await i.reply({
                    content: `** يـوجد لـديـك عـمـلـيـة شــراء فـ الـوقـت الحـالـي بـ الفـعـل **`,
                    ephemeral: true,
                });
            }
const auctiondatauser = await db.get(`auction_ticket_${i.member.id}.userId`);
    if (auctiondatauser !== i.user.id) {
                return await i.reply({
                    content: `**يمكن ل صاحب التكت فقط استعمال الازرار**`,
                    ephemeral: true,
                });
            }
            try {
                await i.reply({
                    content: `**__<@${i.user.id}> يرجى تحويل  المبلغ الاتي ليتم طلبك ، \` عندك ٥ دقايق عشان تحول \`__**`
                });
                await i.channel.send(`#credit ${config.transfer} ${config.tax_everyone_auction}`);
                await db.set(`auction_credit_${i.member.id}`, i.member.id);
                const collectorFilter = (m) => m.author.bot === true;
                const collector = i.channel.createMessageCollector({
                    filter: collectorFilter,
                    time: 300000,
                });
                collector.on("collect", async (c) => {
  if (c.content == `**:moneybag: | ${i.user.username}, has transferred \`$${config.no_tax_everyone_auction}\` to <@!${config.transfer}> **`) {
                        collector.stop("DONE");
                    }
                });
                    collector.on("end", async (collected, reason) => {
                    console.log(reason);
                    if (reason === "DONE") {
                                const row = new ActionRowBuilder().addComponents(
                                    new ButtonBuilder()
                                        .setCustomId("auction-evry-buy")
                                        .setLabel("أضــغـط هـنـا")
                                        .setStyle(ButtonStyle.Secondary)
                                        .setEmoji("<a:Blue_star:1371238361787797575>")
                               );
                                    await i.channel.send({
                                        content: `**__
# تم شراء المزاد بنجاح!
يرجى الانتظار دورك في المزاد
او انتظار الاداري
املئ وقتك با الاستغفار__**
<@&${config.Actionadmins}>`,
                                       //components: [row]
                                    });
                                                            await i.channel.send({
                                        content: `**__
**__مزاد  

- نوع المزاد:

- صاحب المزاد: <@${i.user.id}>

- سعر الابتدائي :

- المنشن :

دليل : 
__**

`,
                                       //components: [row]
                                    });
                            await db.delete(`auction_credit_${i.member.id}`);
                            await db.delete(`auction_ticket_${i.user.id}`);
                    } else {
                        await db.delete(`auction_credit_${i.member.id}`);
                        await db.delete(`auction_ticket_${i.user.id}`);
                        await i.channel.send({ content: `**لم يتم التحويل في الوقت المحدد او حدثت مشكلة ما**`});
                    }
                });
            } catch (error) {
                console.error("Error in every-auction case:", error);
            }
          } break;
           case "here-auction": {
const data = await db.get(`auction_credit_${i.member.id}`);
    if (data) {
                return await i.reply({
                    content: `** يـوجد لـديـك عـمـلـيـة شــراء فـ الـوقـت الحـالـي بـ الفـعـل **`,
                    ephemeral: true,
                });
            }
const auctiondatauser = await db.get(`auction_ticket_${i.member.id}.userId`);
    if (auctiondatauser !== i.user.id) {
                return await i.reply({
                    content: `**يمكن ل صاحب التكت فقط استعمال الازرار**`,
                    ephemeral: true,
                });
            }
            try {
                await i.reply({
                    content: `**__<@${i.user.id}> يرجى تحويل  المبلغ الاتي ليتم طلبك ، \` عندك ٥ دقايق عشان تحول \`__**`
                });
                await i.channel.send(`#credit ${config.transfer} ${config.tax_here_auction}`);
                await db.set(`auction_credit_${i.member.id}`, i.member.id);
                const collectorFilter = (m) => m.author.bot === true;
                const collector = i.channel.createMessageCollector({
                    filter: collectorFilter,
                    time: 300000,
                });
                collector.on("collect", async (c) => {
  if (c.content == `**:moneybag: | ${i.user.username}, has transferred \`$${config.no_tax_here_auction}\` to <@!${config.transfer}> **`) {
                        collector.stop("DONE");
                    }
                });
                    collector.on("end", async (collected, reason) => {
                    console.log(reason);
                    if (reason === "DONE") {
                                const row = new ActionRowBuilder().addComponents(
                                    new ButtonBuilder()
                                        .setCustomId("auction-evry-buy")
                                        .setLabel("أضــغـط هـنـا")
                                        .setStyle(ButtonStyle.Secondary)
                                        .setEmoji("<a:Blue_star:1371238361787797575>")
                               );
                                    await i.channel.send({
                                        content: `**__
# تم شراء المزاد بنجاح!
يرجى الانتظار دورك في المزاد
او انتظار الاداري
املئ وقتك با الاستغفار__**
<@&${config.Actionadmins}>`,
                                       //components: [row]
                                    });
                                                            await i.channel.send({
                                        content: `**__
**__ 

- نوع المزاد:

- صاحب المزاد: <@${i.user.id}>

- سعر الابتدائي :

- المنشن :

دليل :
 __**
`,
                                       //components: [row]
                                    });
                            await db.delete(`auction_credit_${i.member.id}`);
                            await db.delete(`auction_ticket_${i.user.id}`);
                    } else {
                        await db.delete(`auction_credit_${i.member.id}`);
                        await db.delete(`auction_ticket_${i.user.id}`);
                        await i.channel.send({ content: `**لم يتم التحويل في الوقت المحدد او حدثت مشكلة ما**`});
                    }
                });
            } catch (error) {
                console.error("Error in here-auction case:", error);
            }
          } break;
           case "mzad-mention": {
const data = await db.get(`auction_credit_${i.member.id}`);
    if (data) {
                return await i.reply({
                    content: `** يـوجد لـديـك عـمـلـيـة شــراء فـ الـوقـت الحـالـي بـ الفـعـل **`,
                    ephemeral: true,
                });
            }
const auctiondatauser = await db.get(`auction_ticket_${i.member.id}.userId`);
    if (auctiondatauser !== i.user.id) {
                return await i.reply({
                    content: `**يمكن ل صاحب التكت فقط استعمال الازرار**`,
                    ephemeral: true,
                });
            }
            try {
                await i.reply({
                    content: `**__<@${i.user.id}> يرجى تحويل  المبلغ الاتي ليتم طلبك ، \` عندك ٥ دقايق عشان تحول \`__**`
                });
                await i.channel.send(`#credit ${config.transfer} ${config.tax_mzad_auction}`);
                await db.set(`auction_credit_${i.member.id}`, i.member.id);
                const collectorFilter = (m) => m.author.bot === true;
                const collector = i.channel.createMessageCollector({
                    filter: collectorFilter,
                    time: 300000,
                });
                collector.on("collect", async (c) => {
  if (c.content == `**:moneybag: | ${i.user.username}, has transferred \`$${config.no_tax_mzad_auction}\` to <@!${config.transfer}> **`) {
                        collector.stop("DONE");
                    }
                });
                    collector.on("end", async (collected, reason) => {
                    console.log(reason);
                    if (reason === "DONE") {
                                const row = new ActionRowBuilder().addComponents(
                                    new ButtonBuilder()
                                        .setCustomId("auction-evry-buy")
                                        .setLabel("أضــغـط هـنـا")
                                        .setStyle(ButtonStyle.Secondary)
                                        .setEmoji("<a:Blue_star:1371238361787797575>")
                               );
                                    await i.channel.send({
                                        content: `**__
# تم شراء المزاد بنجاح!
يرجى الانتظار دورك في المزاد
او انتظار الاداري
املئ وقتك با الاستغفار__**
<@&${config.Actionadmins}>`,
                                       //components: [row]
                                    });
                                                            await i.channel.send({
                                        content: `**__
**__ 

- نوع المزاد:

- صاحب المزاد:<@${i.user.id}>

- سعر الابتدائي :

- المنشن :

دليل : __**

`,
                                       //components: [row]
                                    });
                            await db.delete(`auction_credit_${i.member.id}`);
                            await db.delete(`auction_ticket_${i.user.id}`);
                    } else {
                        await db.delete(`auction_credit_${i.member.id}`);
                        await db.delete(`auction_ticket_${i.user.id}`);
                        await i.channel.send({ content: `**لم يتم التحويل في الوقت المحدد او حدثت مشكلة ما**`});
                    }
                });
            } catch (error) {
                console.error("Error in every-auction case:", error);
            }
        } break;
        
                     case "buy-ads": {
  let Adsadmins = i.guild.roles.cache.get(config.Adsadmins)
         const adsdata = await db.get(`ads_ticket_${i.member.id}`);
         if (adsdata) {
           await i.reply({ content : `لـديـك تـكـت بـ الفـعـل : <#${adsdata.channelId}>` , ephemeral: true })
           return;
         }
        await i.deferReply({ephemeral: true});
                  const channel = await i.guild.channels.create({
                    name: `ads_${i.user.tag}`,
                    type: ChannelType.GuildText,
                    parent: `${config.Adscat}`,
                 permissionOverwrites: [
        {
          id: i.user.id,
          allow: ['SendMessages','EmbedLinks','AttachFiles','ViewChannel']
        },
        {
          id: i.guild.roles.everyone,
          deny: ['SendMessages'],
          deny: ['ViewChannel']
        },
        {
          id: Adsadmins.id,
          allow: ['SendMessages','MentionEveryone','EmbedLinks','AttachFiles','ViewChannel']
        },
                    ],
                  });
                  await db.set(`ads_ticket_${i.member.id}`, {
                    userId: i.member.id,
                    channelId: channel.id,
                  });
                  const row = new ActionRowBuilder()
                    .addComponents(
                      new ButtonBuilder()
                        .setCustomId("Special")
                        .setLabel("Special")
                        .setStyle(ButtonStyle.Success)
                        .setEmoji("<a:Money:1371237765060235314>"),
                    )
                    .addComponents(
                      new ButtonBuilder()
                        .setCustomId("Daimond")
                        .setLabel("Daimond")
                        .setStyle(ButtonStyle.Success)
                        .setEmoji("<a:Money:1371237765060235314>"),
                    )
                    .addComponents(
                      new ButtonBuilder()
                        .setCustomId("Gold")
                        .setLabel("Gold")
                        .setStyle(ButtonStyle.Success)
                        .setEmoji("<a:Money:1371237765060235314>"),
                    )
                    .addComponents(
                      new ButtonBuilder()
                        .setCustomId("Iron")
                        .setLabel("Iron")
                        .setStyle(ButtonStyle.Success)
                        .setEmoji("<a:Money:1371237765060235314>"),
                    )
                      .addComponents(
                      new ButtonBuilder()
                        .setCustomId("adsclose")
                        .setLabel("اغلاق التكت")
                        .setStyle(ButtonStyle.Danger)
                        .setEmoji("🔒"),
                    );
         const Adsimage = config.Adsimage;
                  await channel.send({
                      embeds: [
                       {
                         title: ` ** تـكـت الاعلانات ** `,
                         description: `** \`-\` 


أولا  إعلان  Special :

السعر : 1m

المنشن : 3 Everyone 4 Here

المواصفات : روم مخصص فيك بأعلى السيرفر !

ثانياً إعلان Daimond  :

السعر : 750k

المنشن : 2 Everyone 2 Here

المواصفات : مواصفات الاعلان الي فوق بس اقل منشن !

ثالثاً إعلان Gold :

السعر : 500k

المنشن : 1 Everyone 1 Here

المواصفات : مواصفات الاعلانات إلي تحت لكن منشن أكثر !

رابعاً إعلان Iron :

السعر : 350k

المنشن : Everyone

المواصفات : منشن بروم الاعلانات للكل Online و Offline !

خامساً إعلان Coal :

السعر : 150k

المنشن : Here

المواصفات : منشن بروم الاعلانات للموجودين عالاغلب بيكونو بين ( 500-100 ) عضو !

مدة الاعلانات تتراوح بين 6 ايام لـ 12 يوم

لضمان دخول اعضاء اكثر يجب عليك القيام ب قيف اوي علي اقل 200,000

نتمنى أن ننال إعجابكم


للشراء يجب التواصل مع طاقم الدعم الفني من  خلال الروم الاتي :  
⁠⍣・㇂🛒㇁تـكـت・الـشـراء

  التحويل الي : 3c_n
**`,
                         author: {
                           name: `${i.guild.name}`,
                           icon_url: i.guild.iconURL({ size: 1024 }),
                         },
                         image: {                    
                           url: `${Adsimage}` 
                         },
                         footer: {
                           text: `Dev by ali._developer`,
                         },
                         timestamp: new Date(),
                       }
                       ],
                    components: [row],
                  });
                  const line = config.Line;
                  await i.editReply({
                    content: `**__ تم انشاء تذكرتك بنجاح : <#${channel.id}> ,  __. **`,
                    ephemeral: true,
                  });
     } break;
      case 'Special': {
          let Adsadmins = i.guild.roles.cache.get(config.Adsadmins)
          const data = await db.get(`ads_credit_${i.member.id}`)
        if (data) return await i.reply({ content: `**لا يمكنك شراء اعلانين في نفس الوقت.**`, ephemeral: true })
        
        await i.deferUpdate();
        await client.channels.cache.get(i.channel.id)?.send({
          content: `- <@${i.member.id}>
**# - لشراء الاعلان يرجى تحويل المبلغ الاتي :
# - __لديك ثلاث دقائق للتحويل__**
` })
                                
                    i.channel.send(`#credit ${setings.owner} ${config.tax_Special_ads}`)
        await db.set(`ads_credit_${i.member.id}`, i.member.id)

        const collectorFilter = m => m.author.bot === true; 
          
        const collector = i.channel.createMessageCollector({ filter: collectorFilter, time: 180000 });
        collector.on('collect', async c => {
          if(c.content == `**:moneybag: | ${i.user.username}, has transferred \`$${config.no_tax_Special_ads}\` to <@!${setings.owner}> **`){
            collector.stop('DONE')
          }
        })

        collector.on('end', async (collected, reason) => {
          console.log(reason)
          if(reason === 'DONE'){
            const msg = await i.channel.send({ content : `\`-\` **<@${i.member.id}>رجاء قم بكتابة اسم روم الاعلان .**
\`-\` **__لا يمكنك تغيير الاسم بعد كتابته.__**` })
            
            const collectorFilter = m => m.author.id === i.user.id;
            
            await i.channel.awaitMessages({ filter : collectorFilter, max : 1, time : 300000, errors : ['time'] })
            .then(async (m) => {
                                   await db.delete(`ads_credit_${i.member.id}`)       
                            await db.delete(`buy_ads_ticket_${i.member.id}`)
             const channel = await m.first().guild.channels.create({
                name : `${m.first().content}`,
                type : ChannelType.GuildText,
                parent : config.Adscat,
                permissionOverwrites:[
        {
          id: i.user.id,
          allow: ['SendMessages','AttachFiles','MentionEveryone','ViewChannel']
        },
        {
          id: i.guild.roles.everyone,
          deny: ['SendMessages'],
          allow: ['ViewChannel']
        },
        {
          id: Adsadmins.id,
          deny: ['SendMessages','AttachFiles','ViewChannel']
        },
                    ],
              })

             
             
             
         
            let datecreated = `<t:${parseInt(Date.now() / 1000)}:R>`;
             await db.set(`ads_${channel.id}`, {
             owner: i.user.id,                 
             every: setings.Special_every,
             here: setings.Special_here,    
             date: datecreated
             })
              
                
                


              
              
              const embed = new EmbedBuilder()
              .setColor('0897f3')
              .setTitle('تم انشاء الاعلان')
              .setFields(
                { name : `تم انشاء الاعلان :`, value : `${channel.name}`, inline : true },
                { name : `نوعه :`, value : `${channel.parent.name}`, inline : true },
                { name : `بواسطة :`, value : `${i.user.username}`, inline : true },
                { name : `صاحب الاعلان :`, value : `<@${i.user.id}>`, inline : true },
                { name : `المنشنات :`, value : `
ايفري : ${setings.Special_every}
هير : ${setings.Special_here}
`, inline : true },
              )
        
              .setFooter({ text : 'Dev by : ali._developer' })
                  await channel.send({ content:`<@${i.user.id}>` ,embeds : [embed] })

                    i.channel.send(`** * تم إنشاء اعلان : <#${channel.id}>**`)
const processEmbed = new EmbedBuilder()
          .setDescription("**Closing ticket in 5 seconds...**")
          .setColor("00ccff");
        await i.channel.send({ embeds: [processEmbed] });       
        setTimeout(() => {
          i.channel.delete();
        }, 7000);

                
                
                
            }).catch(async (err) => {
              console.log(err)
              msg.edit({ content : `**لم يتم كتابة اسم في الوقت المحدد.**` })

            })
          }
        })
      } break;
                         case 'adsclose': {     
        
                           await db.delete(`ads_credit_${i.member.id}`)       
         await db.delete(`ads_ticket_${i.member.id}`)
        const processEmbed = new EmbedBuilder()
          .setDescription("**Closing ticket in 5 seconds...**")
          .setColor("00ccff");
        await i.reply({ embeds: [processEmbed] });       
        setTimeout(() => {
          i.channel.delete();
        }, 7000);   
          } break;
                     case "buy-order": {
  let Ourderadmins = i.guild.roles.cache.get(config.Ourderadmins)
         const orderdata = await db.get(`order_ticket_${i.member.id}`);
         if (orderdata) {
           await i.reply({ content : `لـديـك تـكـت بـ الفـعـل : <#${orderdata.channelId}>` , ephemeral: true })
           return;
         }
        await i.deferReply({ephemeral: true});
                  const channel = await i.guild.channels.create({
                    name: `order_${i.user.tag}`,
                    type: ChannelType.GuildText,
                    parent: `${config.ordercat}`,
                 permissionOverwrites: [
        {
          id: i.user.id,
          allow: ['SendMessages','EmbedLinks','AttachFiles','ViewChannel']
        },
        {
          id: i.guild.roles.everyone,
          deny: ['SendMessages'],
          deny: ['ViewChannel']
        },
        {
          id: Ourderadmins.id,
          allow: ['SendMessages','MentionEveryone','EmbedLinks','AttachFiles','ViewChannel']
        },
                    ],
                  });
                  await db.set(`order_ticket_${i.member.id}`, {
                    userId: i.member.id,
                    channelId: channel.id,
                  });
                  const row = new ActionRowBuilder()
                    .addComponents(
                      new ButtonBuilder() 
                        .setCustomId("every-order")
                        .setLabel("مــنـشـن ايـفـري")
                        .setStyle(ButtonStyle.Success)
                        .setEmoji('<a:HP_Green_Moon:1371241373235413133>'),
                    )
                    .addComponents(
                      new ButtonBuilder()
                        .setCustomId("here-order")
                        .setLabel("مـنـشـن هـيـر")
                        .setStyle(ButtonStyle.Success)
                        .setEmoji('<a:HP_Green_Moon:1371241373235413133>'),
                    )
                    .addComponents(
                      new ButtonBuilder()
                        .setCustomId("claim-order")
                        .setLabel("استلام التكت")
                        .setStyle(ButtonStyle.Success)
                       .setEmoji('<a:HP_Green_Moon:1371241373235413133>'),
                        )  
                      .addComponents(
                      new ButtonBuilder()
                        .setCustomId("orderclose")
                        .setLabel("اغلاق التكت")
                        .setStyle(ButtonStyle.Danger)
                        .setEmoji("🔒"),
                    );
         const orderimage = config.orderimage;
                  await channel.send({
                     content: `<@${i.user.id}> <@&${config.Spportadmins}>`,
                      embeds: [
                       {
                         title: ` ** تـكـت الطـلـبـات ** `,
                         description: `# - اسعار الطلبات  ${i.guild.name} 
**__
-    𝐞𝐯𝐞𝐫𝐲𝐨𝐧𝐞 = ${config.tax_everyone_price}
-   𝐡𝐞𝐫𝐞 = ${config.tax_here_price}
-   𝐭𝐚𝐥𝐚𝐛𝐚𝐭 𝐦𝐞𝐧𝐭𝐢𝐨𝐧 = ${config.tax_nomen_price}
__**`,
                         author: {
                           name: `${i.guild.name}`,
                           icon_url: i.guild.iconURL({ size: 1024 }),
                         },
                         image: {                    
                           url: `${orderimage}` 
                         },
                         footer: {
                           text: `Dev by ali._developer.`,
                         },
                         timestamp: new Date(),
                       }
                       ],
                    components: [row],
                  });
                  const line = config.Line;
                  await i.editReply({
                    content: `**__ تم انشاء تذكرتك بنجاح : <#${channel.id}> ,  __. **`,
                    ephemeral: true,
                  });
                } break;
       case "every-order": {
const data = await db.get(`order_credit_${i.member.id}`);
    if (data) {
                return await i.reply({
                    content: `** يـوجد لـديـك عـمـلـيـة شــراء فـ الـوقـت الحـالـي بـ الفـعـل **`,
                    ephemeral: true,
                });
            }
const orderdatauser = await db.get(`order_ticket_${i.member.id}.userId`);
    if (orderdatauser !== i.user.id) {
                return await i.reply({
                    content: `**يمكن ل صاحب التكت فقط استعمال الازرار**`,
                    ephemeral: true,
                });
            }
            try {
                await i.reply({
                    content: `**__<@${i.user.id}> يرجى تحويل  المبلغ الاتي ليتم طلبك ، \` عندك ٥ دقايق عشان تحول \`__**`
                });

                await i.channel.send(`#credit ${config.transfer} ${config.tax_everyone_price}`);

                await db.set(`order_credit_${i.member.id}`, i.member.id);

                const collectorFilter = (m) => m.author.bot === true;
                const collector = i.channel.createMessageCollector({
                    filter: collectorFilter,
                    time: 300000,
                });

                collector.on("collect", async (c) => {
  if (c.content == `**:moneybag: | ${i.user.username}, has transferred \`$${config.no_tax_everyone_price}\` to <@!${config.transfer}> **`) {
                        collector.stop("DONE");
                    }
                });

    collector.on("end", async (collected, reason) => {
                    console.log(reason);
                    if (reason === "DONE") {

                                const row = new ActionRowBuilder().addComponents(
                                    new ButtonBuilder()
                                        .setCustomId("everyone-buy")
                                        .setLabel("أضــغـط هـنـا")
                                        .setStyle(ButtonStyle.Secondary)
                                        .setEmoji('<a:HP_Green_Moon:1371241373235413133>')
                               );

                        
                                    await i.channel.send({
                                        content: `**__ يرجى كتابة طلبك وعندك يوم كامل اذا كتبته __\` سوف يتم مسح الروم ولا نعطيك فلوسك . \`  \n استعمل الزر في الاسفل ل نشر الطلب**`,
                                        components: [row]
                                    });
                                

                                 

                            await db.delete(`order_credit_${i.member.id}`);
                            await db.delete(`order_ticket_${i.user.id}`);
                        
                    } else {
                        await db.delete(`order_credit_${i.member.id}`);
                        await db.delete(`order_ticket_${i.user.id}`);
                        await i.channel.send({ content: `**لم يتم التحويل في الوقت المحدد او حدثت مشكلة ما**`});
                    }
                });
            } catch (error) {
                console.error("Error in every-order case:", error);
            }
        } break;
            
            
            
           case "here-order": {
const data = await db.get(`order_credit_${i.member.id}`);
    if (data) {
                return await i.reply({
                    content: `** يـوجد لـديـك عـمـلـيـة شــراء فـ الـوقـت الحـالـي بـ الفـعـل **`,
                    ephemeral: true,
                });
            }
const orderdatauser = await db.get(`order_ticket_${i.member.id}.userId`);
    if (orderdatauser !== i.user.id) {
                return await i.reply({
                    content: `**يمكن ل صاحب التكت فقط استعمال الازرار**`,
                    ephemeral: true,
                });
            }
            try {
                await i.reply({
                    content: `**__<@${i.user.id}> يرجى تحويل  المبلغ الاتي ليتم طلبك ، \` عندك ٥ دقايق عشان تحول \`__**`
                });
                await i.channel.send(`#credit ${config.transfer} ${config.tax_here_price}`);
                await db.set(`order_credit_${i.member.id}`, i.member.id);
                const collectorFilter = (m) => m.author.bot === true;
                const collector = i.channel.createMessageCollector({
                    filter: collectorFilter,
                    time: 300000,
                });
                collector.on("collect", async (c) => {
  if (c.content == `**:moneybag: | ${i.user.username}, has transferred \`$${config.no_tax_here_price}\` to <@!${config.transfer}> **`) {
                        collector.stop("DONE");
                    }
                });
    collector.on("end", async (collected, reason) => {
                    console.log(reason);
                    if (reason === "DONE") {
                                const row = new ActionRowBuilder().addComponents(
                                    new ButtonBuilder()
                                        .setCustomId("here-buy")
                                        .setLabel("أضــغـط هـنـا")
                                        .setStyle(ButtonStyle.Secondary)
                                        .setEmoji('<a:HP_Green_Moon:1371241373235413133>')
                               );
                                    await i.channel.send({
                                        content: `**__ يرجى كتابة طلبك وعندك يوم كامل اذا كتبته __\` سوف يتم مسح الروم ولا نعطيك فلوسك . \`  \n استعمل الزر في الاسفل ل نشر الطلب**`,
                                        components: [row]
                                    });
                            await db.delete(`order_credit_${i.member.id}`);
                            await db.delete(`order_ticket_${i.user.id}`);
                    } else {
                        await db.delete(`order_credit_${i.member.id}`);
                        await db.delete(`order_ticket_${i.user.id}`);
                        await i.channel.send({ content: `**لم يتم التحويل في الوقت المحدد او حدثت مشكلة ما**`});
                    }
                });
            } catch (error) {
                console.error("Error in every-order case:", error);
            }
        } break;
        
            
            
            
              case "nomen-order": {
const data = await db.get(`order_credit_${i.member.id}`);
    if (data) {
                return await i.reply({
                    content: `** يـوجد لـديـك عـمـلـيـة شــراء فـ الـوقـت الحـالـي بـ الفـعـل **`,
                    ephemeral: true,
                });
            }
const orderdatauser = await db.get(`order_ticket_${i.member.id}.userId`);
    if (orderdatauser !== i.user.id) {
                return await i.reply({
                    content: `**يمكن ل صاحب التكت فقط استعمال الازرار**`,
                    ephemeral: true,
                });
            }
            try {
                await i.reply({
                    content: `**__<@${i.user.id}> يرجى تحويل  المبلغ الاتي ليتم طلبك ، \` عندك ٥ دقايق عشان تحول \`__**`
                });
                await i.channel.send(`#credit ${config.transfer} ${config.tax_nomen_price}`);
                await db.set(`order_credit_${i.member.id}`, i.member.id);
                const collectorFilter = (m) => m.author.bot === true;
                const collector = i.channel.createMessageCollector({
                    filter: collectorFilter,
                    time: 300000,
                });
                collector.on("collect", async (c) => {
  if (c.content == `**:moneybag: | ${i.user.username}, has transferred \`$${config.no_tax_nomen_price}\` to <@!${config.transfer}> **`) {
                        collector.stop("DONE");
                    }
                });
    collector.on("end", async (collected, reason) => {
                    console.log(reason);
                    if (reason === "DONE") {
                                const row = new ActionRowBuilder().addComponents(
                                    new ButtonBuilder()
                                        .setCustomId("nomen-buy")
                                        .setLabel("أضــغـط هـنـا")
                                        .setStyle(ButtonStyle.Secondary)
                                        .setEmoji('<a:HP_Green_Moon:1371241373235413133>')
                               );
                                    await i.channel.send({
                                        content: `**__ يرجى كتابة طلبك وعندك يوم كامل اذا كتبته __\` سوف يتم مسح الروم ولا نعطيك فلوسك . \`  \n استعمل الزر في الاسفل ل نشر الطلب**`,
                                        components: [row]
                                    });
                            await db.delete(`order_credit_${i.member.id}`);
                            await db.delete(`order_ticket_${i.user.id}`);
                    } else {
                        await db.delete(`order_credit_${i.member.id}`);
                        await db.delete(`order_ticket_${i.user.id}`);
                        await i.channel.send({ content: `**لم يتم التحويل في الوقت المحدد او حدثت مشكلة ما**`});
                    }
                });
            } catch (error) {
                console.error("Error in every-order case:", error);
            }
        } break;
 case 'orderclose': {     
        
                           await db.delete(`order_credit_${i.member.id}`)       
         await db.delete(`order_ticket_${i.member.id}`)
        const processEmbed = new EmbedBuilder()
          .setDescription("**Closing ticket in 5 seconds...**")
          .setColor("00ccff");
        await i.reply({ embeds: [processEmbed] });       
        setTimeout(() => {
          i.channel.delete();
        }, 7000);  
        } break;
     case "yes": {
    if (!i.member.permissions.has(PermissionsBitField.Flags.Administrator)) return
        i.deferReply({ ephemeral: true }).then(msg => {
          setTimeout(()=> {
            msg.delete();
          }, 1000)
        })
        const messageId = i.message.id;
        sug[messageId].state = "yes"
        fs.writeFile("sug.json", JSON.stringify(sug), (err) => {
          if (err)
            console.error(err)
        })
        var user = i.guild.members.cache.get(sug[messageId].user);
        const msg = await i.channel.messages.fetch(messageId)
        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder()
          .setCustomId("like")
          .setLabel("👍")
          .setStyle(ButtonStyle.Primary),
          new ButtonBuilder()
          .setCustomId("dislike")
          .setLabel("👎")
          .setStyle(ButtonStyle.Primary),
        );
        msg.edit({
          embeds : [
            new EmbedBuilder()
              .setTitle("📝 اقتراح جديد")
              .setDescription(`\`\`\`${sug[messageId].msg}\`\`\``)
              .setAuthor({name: `${user.user.displayName}`,})
              .setThumbnail(user.user.displayAvatarURL({ size: 1024 }))
              .setFooter({text: `تم الارسال بواسطة : ${user.user.tag}`,icon_url: user.user.displayAvatarURL({ size: 1024 })})
              .setColor("#00FF00")
              .setFields(
                { name: 'الحاله', value: 'مقبول', inline: true },
                { name: 'تقيم', value: `👍 ${sug[messageId].like} / 👎 ${sug[messageId].dislike}`, inline: true },
              )
              .setTimestamp()
          ],
          components: [row]
        })

        
      } break;
        case "no": {
            if (!i.member.permissions.has(PermissionsBitField.Flags.Administrator)) return
            i.deferReply({ ephemeral: true }).then(msg => {
            setTimeout(()=> {
              msg.delete();
            }, 1000)
          })
          const messageId = i.message.id;
          sug[messageId].state = "no"
          fs.writeFile("sug.json", JSON.stringify(sug), (err) => {
            if (err)
              console.error(err)
          })
          var user = i.guild.members.cache.get(sug[messageId].user);
          const msg = await i.channel.messages.fetch(messageId)
          const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
            .setCustomId("like")
            .setLabel("👍")
            .setStyle(ButtonStyle.Primary),
            new ButtonBuilder()
            .setCustomId("dislike")
            .setLabel("👎")
            .setStyle(ButtonStyle.Primary),
          );
          msg.edit({
            embeds : [
              new EmbedBuilder()
                .setTitle("📝 اقتراح جديد")
                .setDescription(`\`\`\`${sug[messageId].msg}\`\`\``)
                .setAuthor({name: `${user.user.displayName}`,})
                .setThumbnail(user.user.displayAvatarURL({ size: 1024 }))
                .setFooter({text: `تم الارسال بواسطة : ${user.user.tag}`,icon_url: user.user.displayAvatarURL({ size: 1024 })})
                .setColor("#FF0000")
                .setFields(
                  { name: 'الحاله', value: 'مرفوض', inline: true },
                  { name: 'تقيم', value: `👍 ${sug[messageId].like} / 👎 ${sug[messageId].dislike}`, inline: true },
                )
                .setTimestamp()
            ],
            components: [row]
          })


        } break;
        case "like": {
          var stop = 0
          const messageId = i.message.id;
          const array = sug[messageId].m
          array.forEach(item => {
              if (item == i.user.id) return stop = 1
          });
          if (stop == 1) return i.deferReply({ ephemeral: true }).then(msg => {setTimeout(()=> {msg.edit("انت مشارك بلفعل");}, 500)})
          i.deferReply({ ephemeral: true }).then(msg => {
            setTimeout(()=> {
              msg.edit("Done");
            }, 500)
            setTimeout(()=> {
              msg.delete();
            }, 1000)
          })
          sug[messageId].m.push(i.user.id)
          sug[messageId].like += 1
          fs.writeFile("sug.json", JSON.stringify(sug), (err) => {
            if (err)
              console.error(err)
          })
          var user = i.guild.members.cache.get(sug[messageId].user);
          const msg = await i.channel.messages.fetch(messageId)
          var d = ""
          var color = ""
          if (sug[messageId].state == "yes"){
            d = "مقبول"
            color = "00FF00"
          } else if (sug[messageId].state == "no"){
            d = "مرفوض"
            color = "FF0000"
          } else if (sug[messageId].state == null){
            d = "⏳ قيد الانتظار"
            color = "87CEFA"
          }
          await msg.edit({
            embeds : [
              new EmbedBuilder()
                .setTitle("📝 اقتراح جديد")
                .setDescription(`\`\`\`${sug[messageId].msg}\`\`\``)
                .setAuthor({name: `${user.user.displayName}`,})
                .setThumbnail(user.user.displayAvatarURL({ size: 1024 }))
                .setFooter({text: `تم الارسال بواسطة : ${user.user.tag}`,icon_url: user.user.displayAvatarURL({ size: 1024 })})
                .setColor("#"+color)
                .setFields(
                  { name: 'الحاله', value: d, inline: true },
                  { name: 'تقيم', value: `👍 ${sug[messageId].like} / 👎 ${sug[messageId].dislike}`, inline: true },
                )
                .setTimestamp()
            ]
          })
        } break;
        case "dislike": {
          var stop = 0
          const messageId = i.message.id;
          const array = sug[messageId].m
          array.forEach(item => {
              if (item == i.user.id) return stop = 1
          });
          if (stop == 1) return i.deferReply({ ephemeral: true }).then(msg => {setTimeout(()=> {msg.edit("انت مشارك بلفعل");}, 500)})
          i.deferReply({ ephemeral: true }).then(msg => {
            setTimeout(()=> {
              msg.edit("Done");
            }, 500)
            setTimeout(()=> {
              msg.delete();
            }, 1000)
          })
          sug[messageId].m.push(i.user.id)
          sug[messageId].dislike += 1
          fs.writeFile("sug.json", JSON.stringify(sug), (err) => {
            if (err)
              console.error(err)
          })
          var user = i.guild.members.cache.get(sug[messageId].user);
          const msg = await i.channel.messages.fetch(messageId)
          var d = ""
          var color = ""
          if (sug[messageId].state == "yes"){
            d = "مقبول"
            color = "00FF00"
          } else if (sug[messageId].state == "no"){
            d = "مرفوض"
            color = "FF0000"
          } else if (sug[messageId].state == null){
            d = "⏳ قيد الانتظار"
            color = "87CEFA"
          }
          await msg.edit({
            embeds : [
              new EmbedBuilder()
                .setTitle("📝 اقتراح جديد")
                .setDescription(`\`\`\`${sug[messageId].msg}\`\`\``)
                .setAuthor({name: `${user.user.displayName}`,})
                .setThumbnail(user.user.displayAvatarURL({ size: 1024 }))
                .setFooter({text: `تم الارسال بواسطة : ${user.user.tag}`,icon_url: user.user.displayAvatarURL({ size: 1024 })})
                .setColor("#"+color)
                .setFields(
                  { name: 'الحاله', value: d, inline: true },
                  { name: 'تقيم', value: `👍 ${sug[messageId].like} / 👎 ${sug[messageId].dislike}`, inline: true },
                )
                .setTimestamp()
            ]
          })
        }


 
 
            
    }
  }
});
const commands = [
 {
      name: 'add-autoreply',
      description: 'اضافة رد تلقائي ',
      dm_permission: false,
      default_member_permissions: 8,
             options: [
        {
          name: `keyword`,
          description: ` الكلمه `,
          type: ApplicationCommandOptionType.String,
          required: true,
        },
   {
          name: `reply`,
          description: ` الرد `,
          type: ApplicationCommandOptionType.String,
          required: true,
        },
      ]
    },
   {
      name: 'remove-autoreply',
      description: 'حذف رد تلقائي',
      dm_permission: false,
      default_member_permissions: 8,
      options: [
        {
          name: 'keyword',
          description: 'الكلمه المراد حذفها',
          type: ApplicationCommandOptionType.String,
          required: true,
        },
      ],
    },
 {
      name: 'add-bad-word',
      description: 'إضافة كلمة إلى قائمة الكلمات الممنوعة.',
      dm_permission: false,
      default_member_permissions: 8,
             options: [
        {
          name: `word`,
          description: `الكلمة المراد منعها.`,
          type: ApplicationCommandOptionType.String,
          required: true,
        },
      ]
    },
   {
      name: 'remove-bad-word',
      description: 'حذف كلمة من قائمة الكلمات الممنوعة.',
      dm_permission: false,
      default_member_permissions: 8,
      options: [
        {
          name: 'word',
          description: 'الكلمه المراد حذفها',
          type: ApplicationCommandOptionType.String,
          required: true,
        },
      ],
    },
    {
      name: 'mentions',
      description: 'عـرض مـنـشـنـات مـتـجـر مـعـيـن',
      dm_permission: false,
      default_member_permissions: 1,
    },
       {
      name: 'ads-mentions',
      description: 'عـرض مـنـشـنـات اعلان مـعـيـن',
      dm_permission: false,
      default_member_permissions: 8,
    },
            {
            name: 'تشهير-نصاب',
        description: 'لتشهير نصاب',
      dm_permission: false,
      default_member_permissions: 1,
        options:[
{
          name: `النصاب`,
      description: 'النصاب',
      type: ApplicationCommandOptionType.User,
      required: true,

},
{
           name: `القصة`,
         description: 'شرح طريقة النصب',
      type: ApplicationCommandOptionType.String,
      required: true,
},
{
            name: `image1`,
         description: 'صورة الدليل',
        type: ApplicationCommandOptionType.Attachment,
      required: true,
},
{
            name: `image2`,
         description: 'الصوره الثانيه',
        type: ApplicationCommandOptionType.Attachment,
      required: false,
},          
    ]},
    
    
       {
            name: 'مزاد',
        description: 'بدء مزاد',
      dm_permission: false,
      default_member_permissions: 1,
        options:[
{
          name: `الشخص`,
      description: 'الشخص صاحب المزاد',
      type: ApplicationCommandOptionType.User,
      required: true,
},

{
           name: `السلعة`,
         description: 'شرح السلعة',
      type: ApplicationCommandOptionType.String,
      required: true,
},
            
{
            name: `السعر`,
            description: 'سعر السلعة',
      type: ApplicationCommandOptionType.String,
      required: true,    
},
            
{
            name: `وقت`,
            description: 'وقت انتهاء المزاد',
      type: ApplicationCommandOptionType.Integer,
      required: true,    
            choices: [
                { name: '5 دقائق', value: 5 },
                { name: '6 دقائق', value: 6 },
                { name: '7 دقائق', value: 7 },
                { name: '8 دقائق', value: 8 },
                { name: '9 دقائق', value: 9 },
                { name: '10 دقائق', value: 10 },
                { name: '11 دقائق', value: 11 },
                { name: '12 دقائق', value: 12 }
            ]

},
{
            name: `المنشن`,
                description: 'نوع منشن المزاد',
      type: ApplicationCommandOptionType.Integer,
      required: true, 
                choices: [
                { name: 'Everyone', value: 0 },
                { name: 'Here', value: 1 },
            ]

}, 
{
            name: `صوره`,
                description: 'صورة للسلعة او للمزاد',
      type: ApplicationCommandOptionType.Attachment,
      required: true,      

},
{
            name: `صوره2`,
                description: 'صورة ثانيه',
      type: ApplicationCommandOptionType.Attachment,
      required: false,      
},
{
            name: `صوره3`,
                description: 'صوره ثالثه',
      type: ApplicationCommandOptionType.Attachment,
      required: false,  
},
    ]},
 
   {
            name: 'order',
        description: 'لعمل طلب',
      dm_permission: false,
      default_member_permissions: 1,
        options:[
{
          name: `الشخص`,
          description: 'صاحب الطلب',
      type: ApplicationCommandOptionType.User,
      required: true,      
},
{
          name: `الطلب`,
          description: 'السلعة المطلوبة',
          type: ApplicationCommandOptionType.String,
          required: true,      
},
{
          name: `المنشن`,
          description: 'نوع منشن الطلب',
      type: ApplicationCommandOptionType.Integer,
          required: true,  
                choices: [
                { name: 'Everyone', value: 0 },
                { name: 'Here', value: 1 },
]
},
    ]}, 
    {
      name: 'r-mentions',
      description: 'اعادة تـعـيـيـن مـنـشـنـات المـتـاجـر ',
      dm_permission: false,
      default_member_permissions: 8,
        
        options:[
            {
          name: 'channel',
      description: 'الروم التي تريد ارسال فيها الاشعار',
      type: ApplicationCommandOptionType.Channel,
      required: false,
     channel_types: [ChannelType.GuildText]

            },
              {
                  name: `image`,
                  description: `صورة الأميبد`,
                  type: ApplicationCommandOptionType.String,
                  required: false,
              },
        ]
    },
     {
        name: 'say-emabed',
        description: 'ارسال رساله با ايمبد',
      dm_permission: false,
      default_member_permissions: 8,
        options:[
{
          name: `msg`,
          description: 'الرساله',
          type: ApplicationCommandOptionType.String,
          required: true,      
},
  {
          name: `room`,
          description: `روم الرساله.`,
          type: ApplicationCommandOptionType.Channel,
          required: true,
          channel_types: [ChannelType.GuildText]
         },
              {
                  name: `image`,
                  description: `صورة الأميبد`,
                  type: ApplicationCommandOptionType.String,
                  required: false,
              },
             {
          name: `title`,
          description: 'العنوان',
          type: ApplicationCommandOptionType.String,
          required: false,      
},
    ]}, 
{
        name: 'say',
        description: 'ارسال رساله',
      dm_permission: false,
      default_member_permissions: 8,
        options:[
{
          name: `msg`,
          description: 'الرساله',
          type: ApplicationCommandOptionType.String,
          required: true,      
},
  {
          name: `room`,
          description: `روم الرساله.`,
          type: ApplicationCommandOptionType.Channel,
          required: true,
          channel_types: [ChannelType.GuildText]
         },
             
    ]}, 
      {
      name: 'set-mention',
      description: 'تحديد عدد منشنات متجر محدد',
      dm_permission: false,
      default_member_permissions: 8,
      options: [
        {
          name: `shop`,
          description: `حدد المتجر الذي تريد التعديل عليه.`,
          type: ApplicationCommandOptionType.Channel,
          required: true,
          channel_types: [ChannelType.GuildText]
        },
        {
          name: `mention`,
          description: `نوع المنشن.`,
          type: ApplicationCommandOptionType.String,
          required: true,
          choices: [
            { name: `@everyone`, value: `everyone` },
            { name: `@here`, value: `here` },
            { name: `@shop_role`, value: `shop_role` },
          ]
        },
        {
          name: `count`,
          description: `عدد المنشنات الذي سيتم تحديده.`,
          type: ApplicationCommandOptionType.Integer,
          required: true,
        },
      ]
    },
    {
      name: 'shop-data',
      description: 'عـرض مـعـلـومـات مـتـجـر مـعـيـن',
      dm_permission: false,
      default_member_permissions: 1,
    },
        {
      name: 'warns',
      description: 'عـرض تـحـذيـرات مـتـجـر مـعـيـن',
      dm_permission: false,
      default_member_permissions: 1,
    },
    {
    name: 'owner',
    description: 'change owner of a shop',
    dm_permission: false,
    default_member_permissions: 1,
    options: [
    {
      name: 'shop',
      description: 'المـتـجـر',
      type: ApplicationCommandOptionType.Channel,
      required: true,
    },
    {
      name: 'new-owner',
      description: 'صـاحـب المـتـجـر الجـديـد',
      type: ApplicationCommandOptionType.User,
      required: true,
    }
    ]
    },
    {
    name: 'warn',
    description: 'warn a shop',
    dm_permission: false,
    default_member_permissions: 1,
    options: [
    {
      name: 'shop',
      description: 'المـتـجـر',
      type: ApplicationCommandOptionType.Channel,
      required: true,
    },
     {
      name: 'thewarn',
      description: 'سبب التحذير',
      type: ApplicationCommandOptionType.String,
      required: true,
    },
    {
      name: 'amount',
      description: 'عـدد التـحـذيـرات',
      type: ApplicationCommandOptionType.Number,
      required: true,
    },
    ]
    },
    {
    name: 'unwarn',
    description: 'warn a shop',
    dm_permission: false,
    default_member_permissions: 1,
    options: [
    {
      name: 'shop',
      description: 'المـتـجـر',
      type: ApplicationCommandOptionType.Channel,
      required: true,
    },
    {
      name: 'amount',
      description: 'عـدد التـحـذيـرات',
      type: ApplicationCommandOptionType.Number,
      required: true,
    },
    ]
    },
    {
      name: 'add-helper',
      description: ' اضـافـة مساعد للمـتـجـر ',
      dm_permission: false,
      default_member_permissions: 1,
      options: [
        {
          name: `helper`,
          description: `المـساعد.`,
          type: ApplicationCommandOptionType.User,
          required: true,
        },
        {
          name: `shop`,
          description: ` المـتـجـر.`,
          type: ApplicationCommandOptionType.Channel,
          required: true,
          channel_types: [ChannelType.GuildText]
         }
      ]
    },
    {
      name: 'remove-helper',
      description: ' ازالة مساعد مـن مـتـجـر مـعـيـن ',
      dm_permission: false,
      default_member_permissions: 1,
      options: [
        {
          name: `helper`,
          description: `المساعد.`,
          type: ApplicationCommandOptionType.User,
          required: true,
        },
        {
          name: `shop`,
          description: ` المـتـجـر.`,
          type: ApplicationCommandOptionType.Channel,
          required: true,
          channel_types: [ChannelType.GuildText]
         }
      ]
    }, 
    
    {
      name: 'fix-problem',
      description: ' إصلاح مشاكل التكت والأزرار ',
      dm_permission: false,
      default_member_permissions: 8,
      options: [
        {
          name: `user`,
          description: `الشخص المراد اصلاح مشاكله`,
          type: ApplicationCommandOptionType.User,
          required: true,
        },
      ]
    }, 
         {
  name: 'delete-channel',
  description: 'حذف روم معين',
  dm_permission: false,
  default_member_permissions: 8,
  options: [
    {
      name: 'channel',
      description: 'the channel you want to delete',
      type: ApplicationCommandOptionType.Channel,
      required: true,
      channel_types: [ChannelType.GuildText]
    },
    {
      name: 'reason',
      description: 'the reason',
      type: ApplicationCommandOptionType.String,
      required: true
       },
      ]
    }, 
              {
  name: 'change-name',
  description: 'تغيير اسم متجر معين',
  dm_permission: false,
  default_member_permissions: 1,
  options: [
    {
      name: 'shop',
      description: 'the shop you want to change type',
      type: ApplicationCommandOptionType.Channel,
      required: true,
      channel_types: [ChannelType.GuildText]
    },
    {
      name: 'new-name',
      description: 'اسم المتجر الجديد',
      type: ApplicationCommandOptionType.String,
      required: true,
    },
      ]
    },
     {
  name: 'delete-shop',
  description: 'delete a shop',
  dm_permission: false,
  admin: true,
  options: [
    {
      name: 'shop',
      description: 'the shop you want to delete',
      type: ApplicationCommandOptionType.Channel,
      required: true,
      channel_types: [ChannelType.GuildText]
    },
    {
      name: 'reason',
      description: 'the reason',
      type: ApplicationCommandOptionType.String,
      required: true
       },
      ]
    }, 
    {
      name: 'add-auto-line',
      description: ' اضـافـة روم لـ رومـات الخط التلقائي ',
      dm_permission: false,
      default_member_permissions: 8,
      options: [
        {
          name: `channel`,
          description: ` الـروم `,
          type: ApplicationCommandOptionType.Channel,
          required: true,
          channel_types: [ChannelType.GuildText]
        },
      ]
    },
       {
      name: 'remove-auto-line',
      description: 'ازالة روم خـط تلقائي',
      dm_permission: false,
      default_member_permissions: 8,
      options: [
        {
          name: `channel`,
          description: ` الـروم `,
          type: ApplicationCommandOptionType.Channel,
          required: true,
          channel_types: [ChannelType.GuildText]
        },
      ]
    },
    {
      name: 'show-auto-lines',
      description: ' عـرض رومـات خـط تلقـائي ',
      dm_permission: false,
      default_member_permissions: 8,
    },
    { 

   name: 'active',
    description: 'لـتـفـعـيـل مـتـجـر',
    dm_permission: false,
    default_member_permissions: 1,
    options:[
    {
      name: 'shop',
      description: 'الـمـتـجـر',
      type: ApplicationCommandOptionType.Channel,
      required: false,
      //choices: choices()
    }
        ] 
        }, 
    {
    name: 'disable',
    description:'لـتـعـطـيـل مـتـجـر مـعـيـن',
    dm_permission: false,
    default_member_permissions: 1,
    options: [
      {
        name: 'shop',
        description: 'االـروم',
        type: ApplicationCommandOptionType.Channel,
        required: true,
      },
      {
        name: 'reason',
        description: 'الـسـبـب',
        type: ApplicationCommandOptionType.String,
        required: true,
      },
    ], 
    }, 
      { 

   name: 'show',
    description: 'لـ اظهار روم',
    dm_permission: false,
    default_member_permissions: 8,
    options:[
    {
      name: 'channel',
      description: 'الروم',
      type: ApplicationCommandOptionType.Channel,
      required: false,
      //choices: choices()
    }
        ] 
        }, 
{
      name: 'add-tax-channel',
      description: ' اضـافـة روم لـ رومـات الضـرائـب ',
      dm_permission: false,
      default_member_permissions: 8,
      options: [
        {
          name: `channel`,
          description: ` الـروم `,
          type: ApplicationCommandOptionType.Channel,
          required: true,
          channel_types: [ChannelType.GuildText]
        },
      ]
    },
    {
      name: 'remove-tax-channel',
      description: ' ازـالـة روم لـ رومـات الضـرائـب ',
      dm_permission: false,
      default_member_permissions: 8,
      options: [
        {
          name: `channel`,
          description: ` الـروم `,
          type: ApplicationCommandOptionType.Channel,
          required: true,
          channel_types: [ChannelType.GuildText]
        },
      ]
    },
    {
      name: 'show-tax-channels',
      description: ' عـرض رومـات الضـرائـب ',
      dm_permission: false,
      default_member_permissions: 8,
    },
    {
      name: 'send-tashfeer',
      description: ' رسـالـة التـشـفـيـر ',
      dm_permission: false,
      default_member_permissions: 8,
    },  
      {
      name: 'send-tickets',
      description: 'ارسال التكتات',
      dm_permission: false,
      default_member_permissions: 8,
    },  
       {
    name: 'add-shop-data',
    description: 'اضافة متجر للداتا',
    dm_permission: false,
    default_member_permissions: 1,
    options: [
    {
      name: 'type',
      description: 'نوع المتجر',
      type: ApplicationCommandOptionType.String,
      required: true,
      choices: chsd
    },
 {
          name: `shop`,
          description: ` المتجر `,
          type: ApplicationCommandOptionType.Channel,
          required: true,
          channel_types: [ChannelType.GuildText]
        },
    {
      name: 'owner',
      description: 'مالك المتجر',
      type: ApplicationCommandOptionType.User,
      required: true,
      //choices: choices()
    }
    ]
    },
       {
      name: "come",
      description: " اسـتـدعـاء عـضـو ",
      dm_permission: false,
      default_member_permissions: 8,
      options: [
        {
          name: 'user',
          description: 'الشخص المرجو استدعائه ',
          type: ApplicationCommandOptionType.User,
          required: true,
        },
       {
          name: 'reason',
          description: ' سبب استدعاء الشخص ',
          type: ApplicationCommandOptionType.String,
          required: true,
        },
      ],
    },
   {
    name: 'transfer',
  description: 'تحويل كوينز',
  dm_permission: false,
      default_member_permissions: 1,
  options: [
    {
      name: 'user',
      description: 'the user',
      type: ApplicationCommandOptionType.User,
      required: true,
    //  channel_types: [ChannelType.GuildText]
    },
    {
      name: 'amount',
      description: 'the amount of coins',
      type: ApplicationCommandOptionType.Number,
      required: true
    },
    {
      name: 'reason',
      description: 'the reason',
      type: ApplicationCommandOptionType.String,
      required: false
    }
    ],
  }, 
    {
    name: 'shop',
    description: 'create a shop',
    dm_permission: false,
    default_member_permissions: 1,
    options: [
    {
      name: 'type',
      description: 'نوع المتجر',
      type: ApplicationCommandOptionType.String,
      required: true,
      choices: chsd
    },
    {
      name: 'name',
      description: 'اسم المتجر',
      type: ApplicationCommandOptionType.String,
      required: true,
     // choices: choices()
    },
    {
      name: 'owner',
      description: 'مالك المتجر',
      type: ApplicationCommandOptionType.User,
      required: true,
      //choices: choices()
    }
    ]
    }
];

client.on('ready', async() => {
const rest = new REST().setToken(config.token);
  try {
    console.log(`Started refreshing ${commands.length} application (/) commands.`);


    const data = await rest.put(
      Routes.applicationCommands(client.user.id),
      { body: commands },
    );

    console.log(`Successfully reloaded ${data.length} application (/) commands.`);
  } catch (error) {
    console.error(error);
  }
 console.log('logged in as ' + client.user.tag)
})
client.login(config.token)
process.on("unhandledRejection", async e => {
  console.log(e)
})
process.on("uncaughtException", async e => {
  console.log(e)
})
process.on("uncaughtExceptionMonitor", async e => {
  console.log(e)
})




// كود خط تلقائي
      const autoline_channel = config['auto-line-channels']; // ايدي الروم (تقدر تضيف اكثر من روم)
      let line = `${config.Line}`//رابط الخط
      
      client.on(`messageCreate`, async message => {
if(message.author.bot) return;
              if(autoline_channel.includes(message.channel.id)) {
                      message.channel.send({files : [line]})
              }
      })


client.on("messageCreate", async (message) => {

  const autotax = config['tax-channels']; // Array of tax channels from config
  if (message.author.bot || !autotax.includes(message.channel.id)) return;
  if (message.content === "m" || message.content === "k"|| message.content === "K"|| message.content === "M"|| message.content === "B"|| message.content === "b"|| message.content === "مليون" || message.content === "الف"|| message.content === "ألف"|| message.content === "ك"|| message.content === "م"|| message.content === "الأف"|| message.content === "الاف"|| message.content === "ملايين"|| message.content === "مليار"|| message.content === "بليون"){
     await message.reply(`يرجى كتابة عدد لحساب ضريبته`);
     return;
  };
  if (message.author.bot){
    return;
  } 
  const content = message.content.trim();
  let args = content;
       if (args.endsWith("m")) args = args.replace(/m/gi, "") * 1000000;
  else if (args.endsWith("k")) args = args.replace(/k/gi, "") * 1000;
  else if (args.endsWith("K")) args = args.replace(/K/gi, "") * 1000;
  else if (args.endsWith("M")) args = args.replace(/M/gi, "") * 1000000;
  else if (args.endsWith("B")) args = args.replace(/B/gi, "") * 1000000000;
  else if (args.endsWith("b")) args = args.replace(/b/gi, "") * 1000000000;
  else if (args.endsWith("مليون"))args = args.replace(/مليون/gi, "") * 1000000;
  else if (args.endsWith("الف")) args = args.replace(/الف/gi, "") * 1000;
  else if (args.endsWith("ألف")) args = args.replace(/ألف/gi, "") * 1000;
  else if (args.endsWith("ك")) args = args.replace(/ك/gi, "") * 1000;
  else if (args.endsWith("م")) args = args.replace(/م/gi, "") * 1000000;
  else if (args.endsWith("آلاف")) args = args.replace(/آلاف/gi, "") * 1000;
  else if (args.endsWith("ألاف")) args = args.replace(/ألاف/gi, "") * 1000;
  else if (args.endsWith("الاف")) args = args.replace(/الاف/gi, "") * 1000;
  else if (args.endsWith("ملايين"))args = args.replace(/ملايين/gi, "") * 1000000;
  else if (args.endsWith("مليار"))args = args.replace(/مليار/gi, "") * 1000000000; 
  else if (args.endsWith("بليون"))args = args.replace(/بليون/gi, "") * 1000000000;
  if (isNaN(args)) {
     return await message.reply("__** لو سمحت الاونر تعب وسوى شي يسمى بشات العام روح اكتب هناك كل شي تبيه بس طبعا بدون ما تخالف القوانين**__");
  } 

  args = parseInt(args);

  if (args == 1) {
    return await message.reply(`اذا مصر تعرف الضريبه مارح اقولك`);
  }

  let tax = Math.floor((args * 20) / 19 + 1);
  let tax2 = Math.floor(args * 0.05);
  let tax3 = Math.floor((tax * 20) / 19 + 1);
  let tax4 = Math.floor(args * 0.95);
    
  let tax5 = Math.floor(tax / 0.95 + 1);
  let tax6 = Math.floor(args / 0.95 + 1);
  let rate = Math.floor(args * 0.02);
    
    const evay = new EmbedBuilder()
    .setAuthor({ name: message.guild.name , iconURL: message.guild.iconURL() })
    .setFooter({ text: message.guild.name , iconURL: message.guild.iconURL() }) //اذا تبي صورة تحت امسح // من اول السطر 
    .setThumbnail(message.guild.iconURL())
    .setTitle(`ضريبة المبلغ  : ${args}`)
    .setColor('#210852') //
     .setFields(
                { name : `** الضريبه العاديه : **  :`, value : `${tax}`, inline : true },
                { name : `** المبلغ بضريبتين : **`, value : `${tax3}`, inline : true },
                { name : ` ** المبلغ كامل مع ضريبه الوسيط :** `, value : `${tax6}`, inline : true },
                { name : ` ** نسبه الوسيط 2% : ** `, value : `${rate}`, inline : true },
                { name : ` ** الضريبه كامله مع نسبه الوسيط : ** `, value : `${tax3 + rate}`, inline : true },
              )
                .setTimestamp()
        .setImage(`${config.line}`)  
  await message.reply({ embeds: [evay] ,}).catch((err) => {
    console.log(err.message);
  });
});



//
//تذكير بدفع الضريبه

client.on('messageCreate', async (message) => {
  if (message.content === '+send') {
   if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator)) return;
    const channels = await message.guild.channels.cache.filter(channel => categoriesIds.includes(channel.parentId) && channel.type === ChannelType.GuildText).map(channel => channel);

    const embed = new EmbedBuilder()
      .setTitle(embedTitle)
      .setDescription(embedDescription)
      .setColor(0x0099FF);

    const button = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel(buttonLabel)
        .setURL(buttonLink)
        .setStyle(ButtonStyle.Link)
    );

    for (const channel of channels) {
      await channel.send({ embeds: [embed], components: [button] });
    }
   await message.reply('✅ Done');
  }
});
//اضافة ايموجي تلقائي
client.on('messageCreate', async message => {
  if (message.author.bot) return;
    if (message.channelId === emojisChannel) {
      try {
          const emojis = message.content;
            const emojisInfo = emojis.match(/<(a?):(\w+):(\d+)>/g) || [];
            const addedEmojis = [];
            for (const emoji of emojisInfo) {
                const [, animated, name, id] = emoji.match(/<(a?):(\w+):(\d+)>/);
                const url = `https://cdn.discordapp.com/emojis/${id}.${animated ? 'gif' : 'png'}`;
              await message.guild.emojis.create({ attachment: url, name: name }).then(emoji => {
        addedEmojis.push(emoji);
     });
          }
        const embed = new EmbedBuilder()
          .setColor(0x888888)
      if (addedEmojis.length > 0) {
          embed.setDescription(`New emojis have been added to this server : ${addedEmojis}`)
            } else {
          embed.setDescription('No emojis added.')
            }
      await message.reply({ embeds: [embed] });
     } catch (error) {
          console.error(error);
          await message.reply({ content: 'An error occurred while using the command.' });
    }
  }
});
//tax بس با امر
client.on("messageCreate", message => {
  if (message.author.bot) return;
  
  if (message.content.startsWith("+tax")) {
    let args = message.content.split(" ")[1];
    if (!args) return message.reply("Please provide a valid number!");
  
    if (args.endsWith("m")) args = args.replace(/m/gi, "") * 1000000;
    else if (args.endsWith("k") || args.endsWith("K")) args = args.replace(/[kK]/gi, "") * 1000;
    let args2 = parseInt(args);
    let tax = Math.floor(args2 * (20 / 19) + 1);
   
    message.reply(`> **Your tax is: ${tax}**`);
  }
});
client.on("messageCreate", msg => {
if(msg.author.bot)return;
    if(msg.channel.id == ""){
if(msg.content.includes('sug')){
msg.react("✅")
msg.react("❌")
}else{
msg.delete();
}
}
});

client.on("messageCreate", msg =>{
if(msg.content === '-'){
msg.delete().then(msg.channel.send({files: [line]}))
}
})


client.on('interactionCreate', interaction => {
    if(interaction.customId == "claims") {
            if(!interaction.guild.roles.cache.get(`${config.Spportadmins}`)) return;
        let embode2= new EmbedBuilder()
        .setDescription(`**تم استلام هذه التذكرة من قبل ${interaction.user}**`)
            .setColor('Random')
        interaction.reply({embeds:[embode2]})
}
});
client.on('interactionCreate', interaction => {
    if(interaction.customId == "scamclaim") {
            if(!interaction.guild.roles.cache.get(`${config.scamadmins}`)) return;
        let embode2= new EmbedBuilder()
        .setDescription(`**تم استلام هذه التذكرة من قبل ${interaction.user}**`)
            .setColor('Random')
        interaction.reply({embeds:[embode2]})
}
});
client.on('interactionCreate', interaction => {
    if(interaction.customId == "scamclaqaim") {
            if(!interaction.guild.roles.cache.get(`${config.Spportadmins}`)) return;
        let embode2= new EmbedBuilder()
        .setDescription(`**تم استلام هذه التذكرة من قبل ${interaction.user}**`)
            .setColor('Random') //{embeds:[embode2]}
        interaction.reply({embeds:[embode2]})
}
});
client.on('interactionCreate', interaction => {
    if(interaction.customId == "claim-order") {
            if(!interaction.guild.roles.cache.get(`${config.Ourderadmins}`)) return;
        let embode2= new EmbedBuilder()
        .setDescription(`**تم استلام هذه التذكرة من قبل ${interaction.user}**`)
            .setColor('Random')
        interaction.reply({embeds:[embode2]})
}
});

client.on('interactionCreate', interaction => {
    if(interaction.customId == "claim-auction") {
       
          if (!interaction.roles.has(config.admins)) {
     interaction.reply(`لـيـس لـديـك صـلاحـيـة لإسـتـخـدام هـذا الأمـر تـحـتـاج رتـبـه <@&${config.admins}>`);
              
        let embode2= new EmbedBuilder()
        .setDescription(`**تم استلام هذه التذكرة من قبل ${interaction.user}**`)
            .setColor('Random')
        
        interaction.reply({embeds:[embode2]})
}
    }
});
client.on('interactionCreate', interaction => {
    if(interaction.customId == "claim-ads") {
            if(!interaction.guild.roles.cache.get(`${config.Adsadmins}`)) return;
        let embode2= new EmbedBuilder()
        .setDescription(`**تم استلام هذه التذكرة من قبل ${interaction.user}**`)
            .setColor('Random')
        interaction.reply({embeds:[embode2]})
}
});



client.on("messageCreate", async msg => { if(msg.content.toLowerCase().startsWith('+font')){
let args = msg.content    
    .split(" ")
    .slice(1)
    .join(" ")
let a = args.replaceAll("A","𝐀").replaceAll("B","𝐁").replaceAll("C","𝐂").replaceAll("D","𝐃").replaceAll("E","𝐄").replaceAll("F","𝐅").replaceAll("G","𝑮").replaceAll("H","𝐇").replaceAll("I","𝐈").replaceAll("J","𝐉").replaceAll("K","𝐊").replaceAll("L","𝐋").replaceAll("M","𝐌").replaceAll("N","𝐍").replaceAll("O","𝐎").replaceAll("P","𝐏").replaceAll("Q","𝐐").replaceAll("R","𝐑").replaceAll("S","𝐒").replaceAll("T","𝐓").replaceAll("U","𝐔").replaceAll("V","𝐕").replaceAll("W","𝐖").replaceAll("X","𝐗").replaceAll("Y","𝐘").replaceAll("Z","𝐙")
    .replaceAll("a","𝐚")
    .replaceAll("b","𝐛")
    .replaceAll("c","𝐜")
    .replaceAll("d","𝐝")
    .replaceAll("e","𝐞")
    .replaceAll("f","𝐟")
    .replaceAll("g","𝐠")
    .replaceAll("h","𝐡")
    .replaceAll("j","𝐣")
    .replaceAll("k","𝐤")
    .replaceAll("l","𝐥")
    .replaceAll("m","𝐦")
    .replaceAll("n","𝐧")
    .replaceAll("o","𝐨")
    .replaceAll("p","𝐩")
    .replaceAll("q","𝐪")
    .replaceAll("r","𝐫")
    .replaceAll("s","𝐬")
    .replaceAll("t","𝐭")
    .replaceAll("u","𝐮")
    .replaceAll("v","𝐯")
    .replaceAll("w","𝐰")
    .replaceAll("x","𝐱")
    .replaceAll("y","𝐲")
    .replaceAll("z","𝐳")
.replaceAll("z","𝐳").replaceAll("0","𝟎").replaceAll("1","𝟏").replaceAll("2","𝟐").replaceAll("3","𝟑").replaceAll("4","𝟒").replaceAll("5","𝟓").replaceAll("6","𝟔").replaceAll("7","𝟕").replaceAll("8","𝟖").replaceAll("9","𝟗").replaceAll("10","𝟏𝟎")

    msg.channel.send(`${a}`)

  }

})

client.on('interactionCreate', async i => {
   
  const owner = await db.get(`shop_${i.channel.id}.owner`)
  if (i.isButton()) {
    if (i.customId === 'mention') {
     if (i.user.id === owner) {

      const modal = new ModalBuilder()
        .setCustomId('mention_modal')
        .setTitle('شراء منشنات');
      const mentionStyle = new TextInputBuilder()
        .setCustomId('amount')
        .setLabel('اكتب عدد المنشنات التي تريد شرائها')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);
      
      const firstActionRow = new ActionRowBuilder().addComponents(mentionStyle);
      modal.addComponents(firstActionRow);
      await i.showModal(modal);
      } else {
       const embed = new EmbedBuilder()
       .setColor('Red')
      .setTitle('Not Shop Owner')
       .setDescription(`You are not the owner of the shop. the owner is <@${owner || 'Not found in the database'}>` )
       await i.reply({ embeds: [embed], ephemeral: true });
    }
    }
  }
  });


client.on('interactionCreate', async i => {
if (i.isModalSubmit()) {
if (i.customId === 'mention_modal') {
const amount = i.fields.getTextInputValue('amount');
if (isNaN(amount)) {
return i.reply({
content: ' **العدد المدخل يجب ان يكون ارقام فقط**',
ephemeral: true
});
}
const embed = new EmbedBuilder()
.setTitle('شراء منشنات')
.setDescription(`**- عزيزي التاجر لقد طلبت شراء منشنات\n- عدد المنشنات : \`${amount}\`\nاختار ادناه نوع المنشنات التي تريد شرائها.**`)
.setImage(`${config.line}`)
.setFooter({ text: 'Dev by :bh.x7' })
.setTimestamp();
const row = new ActionRowBuilder()
.addComponents(new ButtonBuilder()
.setCustomId('here'+amount)
.setLabel('منشن هير')
.setStyle(ButtonStyle.Primary))  .addComponents(new ButtonBuilder()
.setCustomId('everyone'+amount)
.setLabel('منشن افري')
.setStyle(ButtonStyle.Primary))
.addComponents(new ButtonBuilder()
.setCustomId('cancel')
.setLabel('الغاء')
.setStyle(ButtonStyle.Danger));
await i.reply({ embeds: [embed], components: [row] });
 

    }
  }
  });
client.on('interactionCreate', async i => {
  const owner = await db.get(`shop_${i.channel.id}.owner`)
  
  if (i.isButton()) {
    
if (i.user.id === owner) {
  
 if (i.customId.startsWith('here')) {

const amount = i.customId.slice("here".length)      
const price = 5000; 
const result = amount * price; 
const heretax = Math.floor(result * (20 / 19) + 1);
const embed = new EmbedBuilder()
.setDescription(`لقد اخترت منشنات هير\nالعدد : \`${amount}\`\nالسعر : \`${result}\`
\`\`\`#credit ${config.transfer} ${heretax}\`\`\``)
.setImage(`${config.line}`)
.setFooter({ text: 'Dev by :evay ' })
.setTimestamp();
 const row = new ActionRowBuilder()
.addComponents(new ButtonBuilder()
.setCustomId('here')
.setLabel('منشن هير')
.setStyle(ButtonStyle.Primary)
.setDisabled(true))              .addComponents(new ButtonBuilder()
.setCustomId('everyone')
.setLabel('منشن افري')
.setStyle(ButtonStyle.Danger)
 .setDisabled(true));
await i.update({ embeds: [embed], components: [row] });
await i.channel.send({
  content: `#credit ${config.transfer} ${heretax}`,
ephemeral: true
});
  const filter = ({ content, author: { id } }) => {
        return (
            content.startsWith(`**:moneybag: | ${i.user.username}, has transferred `) &&
            content.includes(`${config.transfer}`) &&
            id === "1342092696805703722" &&
            (Number(content.slice(content.lastIndexOf("`") - String(heretax).length, content.lastIndexOf("`"))) >= result)
        );
    };

    
const collector = i.channel.createMessageCollector({
  filter,
  max: 1,
  time: 60000,
});
let iscollected = false;
collector.on("collect", async (collected) => {
  iscollected = true;
  const data = await db.get(`shop_${i.channel.id}`);
  if (data) {
    await db.add(`shop_${i.channel.id}.here`, amount);
    const embedv = new EmbedBuilder()
      .setTitle("تمت عملية الشراء بنجاح")
      .setDescription(
        `تم شراء منشنات هير بنجاح\nالعدد : \`${amount}\`\nالعدد الان : \`${data.here}\``
      )
    .setImage(`${config.line}`)
      .setFooter({ text: "Dev by :bh.x7 " })
      .setTimestamp();
      
       const embed = new EmbedBuilder()
      .setTitle("تمت عملية الشراء منشنات")
      .setDescription(`
## تم شراء منشنات هير بنجاح
### المتجر : <#${i.channel.id}> 
### السعر : ${result}
### الكميه : ${amount}
`)
       .setImage(`${config.line}`)
      .setFooter({ text: "Dev by :bh.x7 " })
      .setTimestamp();
                const dnbuy = await client.channels.fetch(`${config.logsbuy}`);
    await i.channel.send({ embeds: [embedv] });
      await dnbuy.send({ embeds: [embed] });
  }
});

collector.on("end", (collected) => {
  if (iscollected) return;
  const embedf = new EmbedBuilder()
    .setTitle("انتهاء الوقت")
    .setDescription("انتهى الوقت لم يتم تحويل المبلغ")
    .setFooter({ text: "Dev by :bh.x7 " })
  .setImage(`${config.line}`)
    .setTimestamp();

  i.channel.send({ embeds: [embedf] });
  console.log(`non`);
}); 
}
}
}
});

client.on('interactionCreate', async i => {
   let shop = i.channel
    const shopData = await db.get(`shop_${shop.id}`)
    const setings = shopData;
  const owner = await db.get(`shop_${i.channel.id}.owner`)
  
  if (i.isButton()) {
    
  if (i.user.id === owner) {
    
 if (i.customId.startsWith('everyone')) {

const amount = i.customId.slice("everyone".length)      
const price = 15000; 
const result = amount * price; 
const evrytax = Math.floor(result * (20 / 19) + 1);
const embed = new EmbedBuilder()
.setDescription(`لقد اخترت منشنات افري\nالعدد : \`${amount}\`\nالسعر : \`${result}\`\nلديك 60 ثانية قم بنسخ الرسالة ادناه للتحويل\n
\`\`\`#credit ${config.transfer} ${evrytax}\`\`\``)
.setImage(`${config.line}`)
.setFooter({ text: 'Dev by :bh.x7 ' })
.setTimestamp();
 const row = new ActionRowBuilder()
.addComponents(new ButtonBuilder()
.setCustomId('here')
.setLabel('منشن هير')
.setStyle(ButtonStyle.Primary)
.setDisabled(true))              .addComponents(new ButtonBuilder()
.setCustomId('everyone')
.setLabel('منشن افري')
.setStyle(ButtonStyle.Danger)
 .setDisabled(true));
await i.update({ embeds: [embed], components: [row] });
await i.channel.send({
  content: `#credit ${config.transfer} ${evrytax}`,
ephemeral: true
});
  const filter = ({ content, author: { id } }) => {
        return (
            content.startsWith(`**:moneybag: | ${i.user.username}, has transferred `) &&
            content.includes(`${config.transfer}`) &&
            id === "1342092696805703722" &&
            (Number(content.slice(content.lastIndexOf("`") - String(evrytax).length, content.lastIndexOf("`"))) >= result)
        );
    };

    const collector = i.channel.createMessageCollector({ 
      filter,               
      max: 1,
      time: 60000,
    });
let iscollected = false;
collector.on('collect', async (collected) => {
  iscollected = true;
    const data = await db.get(`shop_${i.channel.id}`)
    if (data) {
    await db.add(`shop_${i.channel.id}.every`, amount)
    const embedv = new EmbedBuilder()
      .setTitle("تمت عملية الشراء بنجاح")
      .setDescription(
        `تم شراء منشنات ايفري بنجاح\nالعدد : \`${amount}\`\nالعدد الان : \`${data.here}\``
      )
    .setImage(`${config.line}`)
      .setFooter({ text: "Dev by :bh.x7 " })
      .setTimestamp();
      
       const embedq = new EmbedBuilder()
      .setTitle("تمت عملية الشراء منشنات")
      .setDescription(`
## تم شراء منشنات ايفري بنجاح
### المتجر : <#${i.channel.id}> 
### السعر : ${result}
### الكميه : ${amount}
`)
       .setImage(`${config.line}`)
      .setFooter({ text: "Dev by :bh.x7 " })
      .setTimestamp();
                const dnbuy = await client.channels.fetch(`${config.logsbuy}`);
    await i.channel.send({ embeds: [embedv] });
      await dnbuy.send({ embeds: [embedq] });
      
    }
        })
   collector.on('end', (collected) => {
     if (iscollected) return;
     const embedc = new EmbedBuilder()
        .setTitle('انتهاء الوقت')
        .setDescription('انتهى الوقت لم يتم تحويل المبلغ')
        .setFooter({ text: 'Dev by : bh.x7' })
        .setTimestamp();
         
          i.channel.send({ embeds: [embedc] });
        console.log(`yes`);
      });
      
  
      }
} 
}
});

client.on('interactionCreate', async i => {
  const data = await db.get(`shop_${i.channel.id}`)
  if (i.isModalSubmit()) {
  if (i.customId === 'partner_modal') {
  if (i.user.id === data.owner) {
  const partner = i.fields.getTextInputValue('partnerId');
const partne_r = i.guild.members.cache.get(partner);
if (!partne_r) {
return i.reply({
content: '**الشخص المدخل ليس موجود بالسيرفر**',
ephemeral: true
});
}
 const embed = new EmbedBuilder()
 .setTitle('اضافه شريك')
 .setDescription(`** عزيزي البائع لقد طلبت ب إضافة هذا الشريك\nالشريك : <@${partner}>**`)
 .setFooter({ text: 'Dev by :ali._developer ' })
 .setImage(`${config.line}`)
 .setTimestamp();
 const row = new ActionRowBuilder()
.addComponents(
new ButtonBuilder()
.setCustomId('confirmpartner'+partner)
.setLabel('اضافه')
.setStyle(ButtonStyle.Success)
)
.addComponents(
new ButtonBuilder()
.setCustomId('cancel')
.setLabel('الغاء')
.setStyle(ButtonStyle.Danger)
);
await i.reply({ embeds: [embed], components: [row] });
  
      }
    }
  }
});



client.on('interactionCreate', async i => {
  
  const owner = await db.get(`shop_${i.channel.id}.owner`)
  
  if (i.isButton()) {
    
  if (i.user.id === owner) {
    
  if (i.customId.startsWith('confirmpartner')) {

const partner = i.customId.slice("confirmpartner".length)



const data = await db.get(`shop_${i.channel.id}`);
const existingPartners = data.partners || [];
  const price = 15000; 
const result = price; 
const parttax = Math.floor(result * (20 / 19) + 1);
const embed = new EmbedBuilder()
.setDescription(`لقد اخترت اضافه شريك\nالسعر : \`${result}\`
\`\`\`#credit ${transfer} ${parttax}\`\`\``)
.setImage(`${config.line}`)
.setFooter({ text: 'Dev by : bh.x7' })
.setTimestamp();
 const row = new ActionRowBuilder()
.addComponents(
new ButtonBuilder()
.setCustomId('confirmpartner')
.setLabel('اضافه')
.setStyle(ButtonStyle.Success)
.setDisabled(true)
)
.addComponents(
new ButtonBuilder()
.setCustomId('cancel')
.setLabel('الغاء')
.setStyle(ButtonStyle.Danger)
.setDisabled(true)
);
await i.update({ embeds: [embed], components: [row] });
await i.channel.send({
  content: `#credit <@!${setings.owner}> ${parttax}`,
ephemeral: true
})
const partne_r = i.guild.members.cache.get(partner);
  const filter = ({ content, author: { id } }) => {
        return (
            content.startsWith(`**:moneybag: | ${i.user.username}, has transferred `) &&
            content.includes(`<@!${setings.owner}>`) &&
            id === "1342092696805703722" &&
            (Number(content.slice(content.lastIndexOf("`") - String(parttax).length, content.lastIndexOf("`"))) >= result)
        );
      };
    let iscollected = false;
        const collector = i.channel.createMessageCollector({
            filter,
            max: 1,
          time: 60000,
        });
        collector.on('collect', async (collected) => {
          iscollected = true;
i.channel.permissionOverwrites.edit(partne_r, {
            ViewChannel: true,
            SendMessages: true,
            MentionEveryone: true,
            SendMessages: true,
            AddReactions: true,
            UseExternalEmojis: true,
            ReadMessageHistory: true,
            AttachFiles: true
        });
         existingPartners.push(partner);
        await db.set(`shop_${i.channel.id}.partners`, existingPartners);
const embeds = new EmbedBuilder()
.setTitle('تمت عملية الشراء بنجاح')
.setDescription(`تم اضافه شريك بنجاح\nالشريك : <@${partner}>`)
.setFooter({ text: 'Dev by : ali._developer' })
.setImage(`${config.line}`)
.setTimestamp();
            
            
            const embedss = new EmbedBuilder()
.setTitle('تمت عملية الشراء')
.setDescription(`
## تم اضافة اشريك : <@${partner}>
## المتجر : ${i.channel}
`)
.setFooter({ text: 'Dev by : ali._developer' })
.setImage(`${config.line}`)
.setTimestamp();
            
             const dnbuy = await client.channels.fetch(`${config.logsbuy}`);
await i.channel.send({ embeds: [embeds] });
await dnbuy.send({ embeds: [embedss] });
        });
    
    collector.on('end', (collected) => {
      if (iscollected) return;
     const embed = new EmbedBuilder()
        .setTitle('انتهاء الوقت')
     .setImage(`${config.line}`)
        .setDescription('انتهى الوقت لم يتم تحويل المبلغ')
        .setFooter({ text: 'Dev by : ali._developer' })
        .setTimestamp();
         
          i.channel.send({ embeds: [embed] });
        console.log(`yes.`);
      });
    
      
     }

    }
  }
});





const sug = JSON.parse(fs.readFileSync('./sug.json', 'utf8'));

client.on("messageCreate", async sox => {
  if (sox.content.startsWith("")){
    if (sox.channelId != "1371256222036135987") return
    if (sox.author.bot) return
    sox.delete()
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("yes")
        .setLabel("قبول")
        .setStyle(ButtonStyle.Success),
      new ButtonBuilder()
        .setCustomId("no")
        .setLabel("رفض")
        .setStyle(ButtonStyle.Danger),
      new ButtonBuilder()
      .setCustomId("like")
      .setLabel("👍")
      .setStyle(ButtonStyle.Primary),
      new ButtonBuilder()
      .setCustomId("dislike")
      .setLabel("👎")
      .setStyle(ButtonStyle.Primary),
    );
    sox.channel.send({
      embeds : [
        new EmbedBuilder()
        .setTitle("📝 اقتراح جديد")
        .setDescription(`\`\`\`${sox.content}\`\`\``)
        .setAuthor({name: `${sox.author.displayName}`,})
        .setThumbnail(sox.author.displayAvatarURL({ size: 1024 }))
        .setFooter({text: `تم الارسال بواسطة : ${sox.author.tag}`,icon_url: sox.author.displayAvatarURL({ size: 1024 })})
        .setColor("#87CEFA")
        .setFields(
          { name: 'الحاله', value: '⏳ قيد الانتظار', inline: true },
          { name: 'تقيم', value: '👍 0 / 👎 0', inline: true },
        )
        .setTimestamp()
      ],
      components: [row],
    }).then(async msg => {
      sug[msg.id] = {
        "user" : sox.author.id,
        "msg" : sox.content,
        "state" : null,
        "like" : 0,
        "dislike" : 0,
        "m" : []
      }
      fs.writeFile("sug.json", JSON.stringify(sug), (err) => {
        if (err)
          console.error(err)
      })
    })
    sox.channel.send(`${config.line}`)
  }
})



const keywords = ['متجر','متجري','عرضي','عرضك','عروضكم','حسابات','حسابي','حسابك','حساب','متوفر','شوب','اوفر','بيع','للبيع','ابيع','متجرها','متجري','متجره','سعري','سعرها','سعره','تبديل','مطلوب','اطلب','evveve','heeeeeeeeeeei',];
// قراءة بيانات القنوات من ملف index.json
client.on('messageCreate', async (message) => {
    if (message.author.bot) return;
const shoppp  = await db.get(`shop_${message.channel.id}`) 
    if (shoppp) {
        const foundKeywords = keywords.filter(word => message.content.includes(word));
        if (foundKeywords.length > 0) {
            const embed = new EmbedBuilder()
                .setTitle('تم العثور على كلمة غير مشفره')
                .setColor('#FF0000')
                .addFields(
                    { name: 'الكلمات غير مشفره:', value: foundKeywords.join(', ') },
                    { name: 'صاحب الرسالة:', value: `<@${await message.author.id}>` },
                    { name: ':الرسالة', value: message.url },
                    { name: 'الروم:', value: message.channel.url }
                );
            const actionRow = new ActionRowBuilder()
                .addComponents(
                    new ButtonBuilder()
                        .setCustomId('admin_button')
                        .setLabel('اضغط لاستلام التحذير')
                        .setStyle(ButtonStyle.Primary)
                );//
            const channelToSendId = config.logs;
            const channelToSend = await message.guild.channels.fetch(channelToSendId);
            channelToSend.send({ content:  `<@&${config.admins}>`, embeds: [embed], components: [actionRow] }).then(sentMessage => {
                const filter = (interaction) => interaction.customId === 'admin_button' && interaction.message.id === sentMessage.id;
                const collector = sentMessage.createMessageComponentCollector({ filter, componentType: ComponentType.Button });
                collector.on('collect', async interaction => {
                    const newEmbed = new EmbedBuilder()
                        .setTitle('تم استلام التحذير')
                        .setColor('#00FF00')

                       .setDescription(` تم استلام التحذير بواسطة   <@${await interaction.user.id}>`)
.addFields(
                    { name: 'الكلمات غير مشفره:', value: foundKeywords.join(', ') },
                    { name: 'صاحب الرسالة:', value: `<@${await message.author.id}>` },
                    { name: ':الرسالة', value: message.url },
                    { name: 'الروم:', value: message.channel.url });
                    const newActionRow = new ActionRowBuilder()
                        .addComponents(
                            new ButtonBuilder()
                                .setCustomId('admin_button')
                                .setLabel(`تم استلام التحذير بواسطة ${ await interaction.user.username}`)
                                .setStyle(ButtonStyle.Primary)
                                .setDisabled(true)
                        );
                    await interaction.update({ embeds: [newEmbed], components: [newActionRow] });
                    db.add(`shop_${message.channel.id}.warns` , 1)
                    const emb = {
      title: `تـم تـحـذيـر الـمـتـجـر `,
      description: `${message.channel.url} `,
      fields: [
     {
          name: 'الـسـبـب: ',
          value: `عـدم تـشـفـيـر الـكـلـمـات الٱتـيـه  :  ${foundKeywords.join(', ')} `,
          inline: true
        }
      ],
      footer: {
        text: `Dev By : 3mo ali._developer`,
      },
      timestamp: new Date(),
    };
const owner = await db.get(`shop_${message.channel.id}`) 
 message.channel.send({embeds:[emb]})
     const shopDatta = await db.get(`shop_${message.channel.id}`);
                });
            }).catch(console.error);
        }
    }
});


  client.on("messageCreate", async message => {
    if (message.author.bot) return;
    if (!message.channel.guild) return;
    if (message.content.startsWith(prefix + 'say')) {
        if (!message.member.permissions.has('MANAGE_CHANNELS')) {
            return;
        }
        let args = message.content.split(' ').slice(2).join(' ');
        let argss = message.content.split(' ');
        let channel = message.mentions.channels.first() || message.guild.channels.cache.get(argss[1]);
        let attach = message.attachments.first();
        if (!channel) return message.channel.send('* 😕 يرجى منشن القناة أو الايدي *');
        if (!args) return message.channel.send('* ❌ يرجى اختيار رسالة *');
        message.delete();


        
        const btn = new ButtonBuilder()
                       .setCustomId('regular')
                       .setLabel('عادي') 
                       .setStyle(ButtonStyle.Primary) 
                   //    .setEmoji('<a:emoji_67:1231400453003280454> ') 
                const btn2 = new ButtonBuilder()
                       .setCustomId('embed')
                       .setLabel('ايمبد')
                       .setStyle(ButtonStyle.Primary) 
                      // .setEmoji('<a:emoji_67:1231400453003280454>');
 const row = new ActionRowBuilder().addComponents(btn,btn2);
        
        const sentMessage = await message.channel.send({ content: `${args}`,components: [row] });

        const filter = (interaction) => {
            return interaction.user.id === message.author.id;
        };

        const collector = message.channel.createMessageComponentCollector({ filter, time: 15000 });

        collector.on('collect', async i => {
            if (i.customId === 'embed') {
                await sentMessage.delete();
                await channel.send({ embeds: [{ description: args }] });
            } else if (i.customId === 'regular') {
                await sentMessage.delete();
                await channel.send({ content: args });
            }
        });

        collector.on('end', collected => {
            if (collected.size === 0) {
                sentMessage.delete();
                message.channel.send('Time is up, message cancelled.').then(m => m.delete({ timeout: 5000 }));
            }
        });
    }
  });


client.on('messageCreate', async message => {
    if (!message.guild) return; 
    if (message.content.startsWith(prefix + 'del')) {
        if (!message.member.permissions.has('MANAGE_CHANNELS')) {
            return;
        }
        const channelMention = message.mentions.channels.first(); 

        if (!channelMention) {
            return message.reply('الرجاء منشن القناة التي تريد حذفها.');
        }

        try {
            await channelMention.delete();
            message.reply('تم حذف الروم بنجاح.');
        } catch (error) {
            console.error('حدث خطأ أثناء محاولة حذف القناة:', error);
            message.reply('حدث خطأ أثناء محاولة حذف القناة.');
        }
    }
  });

client.on('messageCreate', async message => {
    if (message.content.startsWith (prefix + "ban")) {
        if (!message.member.permissions.has('MANAGE_ROLES')) {
            return;
        }
                let args = message.content.split(' ').slice(1);

        if (!args[0]) return message.reply({ embeds: [new MessageEmbed().setDescription(`*Command: ban\n\nBans a member.\n\nUsage:\n\n\-ban\  \[user]\ (reason)\n\n \Examples:*\n \-ban <@${message.author.id}>\n -ban <@${message.author.id}> spamming\n `)] })

        let member = message.mentions.members.first() || message.guild.members.cache.get(args[0]);

        if (member) {

          let reason = args.slice(1).join(' ');

          if (!reason) reason = 'none';


          member.ban({ reason })

            .then(() => message.reply(`✅** user banned from the server!** ✈️` ))
            .catch(() => message.reply('*:x: - I can\'t ban this member*'))

        } else {
          return message.reply('*:x: - I can\'t find this member on the server*' )
        }
  }
  });
 
client.on('messageCreate', async message => {
    if (message.content.toLowerCase().startsWith(prefix +'server')) {
      await message.guild.members.fetch();
    const members = message.guild.members.cache;
    const channels = message.guild.channels.cache;
    const boostCount = message.guild.premiumSubscriptionCount;
    const verificationLevel = message.guild.verificationLevel;
    const rolesCount = message.guild.roles.cache.size;

    await message.reply({
        embeds: [
                new EmbedBuilder()
                .setColor("#ce2a2a")
                .setThumbnail(message.guild.iconURL({ dynamic: true, size: 1024, format: 'png' }))
                .addFields(
                    { name: '🆔 Server ID:', value:` ${message.guildId}`, inline: true },
                    { name: '📆 Created On:', value: `**<t:${Math.floor(message.guild.createdTimestamp / 1000)}:R>**`, inline: true },
                    { name: '👑 Owned by:', value: `<@!${message.guild.ownerId}>`, inline: true },
                    { name: '👥  Members',  value: ` **${message.guild.memberCount}** : 
                    **${members.filter(member => member.presence?.status === 'online').size + members.filter(member => member.presence?.status === 'idle').size + members.filter(member => member.presence?.status === 'dnd').size}** Online \n**${members.filter(member => !['online', 'idle', 'dnd'].includes(member.presence?.status)).size}** Offline\n**${members.filter(member => member.user.bot).size}** Bot`, inline: true },
                    { name: '💬 Channels', value: `**${message.guild.channels.cache.size}** :
**${channels.filter(channel => channel.type === 0).size}** Text | **${channels.filter(channel => channel.type === 2).size}** Voice\n**${channels.filter(channel => channel.type === 4).size}** Category`, inline: true },
                    { name: '🌐 Others:' , value: `Verification Level: **${verificationLevel}**\nBoosts: **${boostCount}** \nRoles: **${rolesCount}**`, inline: true },
                )
        ]
    });
    }
    })





client.on("messageCreate", async message => {
   if (!message.guild || message.author.bot) return;
    
  const args = message.content.slice('').trim().split(/ +/);
  const command = args.shift().toLowerCase();

    if (command === "+come") {
  if (!message.member.permissions.has(PermissionFlagsBits.MANAGE_CHANNELS)) {
    return;
       }
        try {
  var al3 = message.content.split(" ").slice(1)[0];
  var user = message.mentions.users.first() || client.users.cache.find(a => a.id === al3);
  var msg = message.content.split(" ").slice(2).join(" ");
  var hero = new EmbedBuilder()
    .setColor(0xff0000)
    .setDescription('You must specify a member when using the command.');
  if (!user) return message.reply({ embeds: [hero] });
  var done = new EmbedBuilder()
    .setColor(0x00ff00)
    .setDescription('A come was sent to the member successfully.');
  var nn = new EmbedBuilder()
    .setColor(0xff0000)
    .setDescription("The command cannot be used on bots.");
  if (user.bot) return message.reply({ embeds: [nn] });
  var mope1 = new EmbedBuilder()
    .setColor(0xffff00)
    .setDescription(`
**Message : Come
Channel : ${message.channel}**
`);
  var mope2 = new EmbedBuilder()
    .setColor(0xffff00)
    .setDescription(`
**Message : ${msg}
Channel : ${message.channel}**
`);
    const row = new ActionRowBuilder()
			.addComponents(
				new ButtonBuilder()
					.setLabel('Open Message')
                  .setStyle(ButtonStyle.Link)  
                .setURL(`https://discord.com/channels/${message.guild.id}/${message.channel.id}/${message.id}`),
     )
      .addComponents(
				new ButtonBuilder()
					.setLabel('Sender Profile')
					.setStyle(ButtonStyle.Link)
          .setURL(`https://discord.com/users/${message.author.id}`),
			);
  if (!msg) {
    user.send({ embeds: [mope1], components: [row] })
      .then(mm => message.reply({ embeds: [done] }))
      .catch(err => message.reply(`**${err}**`));
  } else {
    user.send({ embeds: [mope2], components: [row] })
     .then(mm => message.reply({ embeds: [done] }))
      .catch(err => message.reply(`**${err}**`));
    }
   } catch (error) {
      console.error(error);
   }
  }

  if (command === '+help') {
    try {
       const embed = new EmbedBuilder()
         .setColor(0xffffff)
         .setTitle('Help Menu')
         .setDescription(`
                  **__
> - هلا والله

> - طلبت المساعده؟ 

> - اختر الامر الي تريد المساعده فيه

__**
                         `)
         .setImage(`${config.bunner}`)
       const menu = new StringSelectMenuBuilder()
        .setCustomId('helpMenu')
        .setPlaceholder('Choose the item you want.')
        .addOptions(
          {
            label: 'اوامر المتاجر',
            value: 'stores'
          },
          {
            label: 'اوامر الاونر',
            value: 'owner'
          },
          {
            label: 'اوامر الاداره',
            value: 'system'
          },
          {
            label: 'اوامر عامه',
            value: 'gems'
          }
        )
      const row = new ActionRowBuilder()
        .addComponents(menu)
      await message.reply({ embeds: [embed], components: [row] });
     } catch (error) {
        console.error(error);
     }
   }
      if (command === '+pri') {
    try {
       const embed = new EmbedBuilder()
         .setColor(0xffffff)
         .setTitle('الاسعار')
         .setDescription(`**__<a:Blue_star:1371238361787797575> اسعار سيرفر kg

<a:StarYellow:1371241495033679980>  - اهلا وسهلا بكم با قسم الاسعار نرجوا ان تعجبكم الاسعار و تكون مناسبه للجميع:)__**`)
         .setImage(`${config.bunner}`)
       const menu = new StringSelectMenuBuilder()
        .setCustomId('pri')
        .setPlaceholder('Choose the item you want.')
        .addOptions(
          {
            label: 'اسعار المتاجر',
            value: 'stores'
          },
          {
            label: 'اسعار المزاد',
            value: 'mzad'
          },
          {
            label: 'اسعار الطلبات',
            value: 'order'
          },
          {
            label: 'اسعار الرتب',
            value: 'role'
          }
        )
      const row = new ActionRowBuilder()
        .addComponents(menu)
      await message.reply({ embeds: [embed], components: [row] });
     } catch (error) {
        console.error(error);
     }
   }
 });

client.on('interactionCreate', async interaction => {
const descriptions = {
  stores: `**__
كلها سلاش كومند__**
`,
  owner: `كلشي تقدر `,
  gems: `
## +server
ل اظهار معلومات السيرفر`, 
 system:`
## +del
لحذف روم معين
## +come
ل ارسال نداء لشخص
## +say
ل ارسال رساله بروم محدد
## +ban
لتبنيد شخص من الخادم
`
  }
//You must add the description for each embed in these definitions
  if (!interaction.isStringSelectMenu()) return;
   if (interaction.customId === 'helpMenu') {
     try {
       const embed = new EmbedBuilder()
         .setAuthor({ name: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dynamic: true }) })
         .setColor(0xffffff)
         .setDescription(descriptions[interaction.values[0]])
         .setFooter({ text: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dynamic: true }) })
         .setThumbnail(interaction.user.displayAvatarURL({ dynamic: true }))
    await interaction.reply({ embeds: [embed], ephemeral: true });
     } catch (error) {
       console.error(error);
       await interaction.reply({ content: 'An error occurred while using the menu.', ephemeral: true });
     }
   }
});


client.on('interactionCreate', async interaction => {
const descriptions = {
  stores: `
<@&${setings.demon_role}>
يمكنه منشن هير لا 20 و 6 ايفري و منشن متجر 30 .
يمكنه مخالفة قانون بيع المنشنات والكسب منها .
يمكنه اضافة لانهائي من الشركاء حيث ان تفتح تيم خاص لك .
 لايدفع ضريبه
 1m with tax
----------------------------
<@&${setings.slayer_role}>
 يمنكه منشن هير 5 هير بالاسبوع مع 5 ايفري بالاسبوع ومنشن متجر 10 .
 لايدفع ضريبه
100k with tax
----------------------------
<@&${setings.ultra_role}>
 يمنكه منشن هير 4 هير بالاسبوع مع 3 ايفري بالاسبوع ومنشن متجر 6 .
 لايدفع ضريبه
50k with tax
----------------------------
<@&${setings.king_role}>
 يمنكه منشن هير 3 هير بالاسبوع مع 2 ايفري بالاسبوع ومنشن متجر 10 .
 لايدفع ضريبه
30k with tax
----------------------------
<@&${setings.krusaki_role}>
 يمنكه منشن هير 2 هير بالاسبوع مع 1 ايفري بالاسبوع ومنشن متجر 4 .
 لايدفع ضريبه
15k with tax
----------------------------
`,
  mzad: `
# # اسعار المزاد  kg $𝐡𝐨𝐩 
**__
## <a:Stars:1371238596018962565> -منشن ايفري
### <a:Blue_star:1371238361787797575> - ${config.tax_everyone_auction}

## <a:Stars:1371238596018962565>  - منشن هير
### <a:gray_stars:1371241530047856720> - ${config.tax_here_auction}

## <a:Stars:1371238596018962565> - منشن مزاد
### <a:StarYellow:1371241495033679980> - ${config.tax_mzad_auction}

__**
`,
  order: `# -  <a:Money:1371237765060235314> اسعار الطلبات 
**__
-  <a:Stars:1371238596018962565>  𝐞𝐯𝐞𝐫𝐲𝐨𝐧𝐞 = ${config.tax_everyone_price}
-  <a:Stars:1371238596018962565> 𝐡𝐞𝐫𝐞 = ${config.tax_here_price}
-  <a:Stars:1371238596018962565> 𝐭𝐚𝐥𝐚𝐛𝐚𝐭 𝐦𝐞𝐧𝐭𝐢𝐨𝐧 = ${config.tax_nomen_price}
__**`, 
 role:`**__ 
# اسعار رتب بسيرفر kg <a:Money:1371237765060235314>
**__ -

- 1# <@&1370853092953948210> 

- نشر في جميع الرومات وخصم علا كل شي بل سيرفر 10% و مزاد مجاني و متجر يجي عليه خصم 40% 

- السعر: 15m

- 2# <@&1370853094161911858> 

- نشر بكل رومات ماعدا #ス「📍」𝐏𝐫𝐨𝐠𝐫𝐚𝐦・بـرمـجيـات وخصم علا كلشي بسيرفر  5% ومزاد مجاني 

- السعر: 10m

- 3# <@&1370853095482986627> 

- نشر في رومات #ス「📍」𝐀𝐜𝐨𝐮𝐧𝐭𝐬・حـسابـات #ス「📍」𝐏𝐫𝐨𝐠𝐫𝐚𝐦・بـرمـجيـات #ス「📍」𝐃𝐞𝐬𝐢𝐠𝐧・تـصامـيـم و تقدر تستخدم منشن ايفري كل ساعتين

-السعر: 5m

- 4# <@&1370853096334295234> 

- نشر في رومات #ス「📍」𝐏𝐫𝐨𝐠𝐫𝐚𝐦・بـرمـجيـات #ス「📍」𝐃𝐞𝐬𝐢𝐠𝐧・تـصامـيـم #ス「📍」𝐆𝐚𝐦𝐞𝐬・الـعـاب 

- السعر: 3.5m

- 5# <@&1370853098603544588> 

- نشر في رومات #ス「📍」𝐆𝐚𝐦𝐞𝐬・الـعـاب #ス「📍」𝐎𝐭𝐡𝐞𝐫・اخـرى 

- السعر: 1m 

-  جميع التحويلات الى <@1342092696805703722> او 1342092696805703722 فقط لانتحمل مسؤولية التحويل لغيره __**
 `
  }
//You must add the description for each embed in these definitions
  if (!interaction.isStringSelectMenu()) return;
   if (interaction.customId === 'pri') {
     try {
       const embed = new EmbedBuilder()
         .setAuthor({ name: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dynamic: true }) })
         .setColor(0xffffff)
         .setDescription(descriptions[interaction.values[0]])
         .setFooter({ text: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dynamic: true }) })
         .setThumbnail(interaction.user.displayAvatarURL({ dynamic: true }))
.setImage('https://cdn.discordapp.com/attachments/1344961581951352883/1345050741391360030/451_20241224154115.png?ex=67c5c69e&is=67c4751e&hm=42fe10d075dcc719d6b2cd418a89b15266cb5ddb119ec0980602164e7b9703ad&')
    await interaction.reply({ embeds: [embed], ephemeral: true });
     } catch (error) {
       console.error(error);
       await interaction.reply({ content: 'An error occurred while using the menu.', ephemeral: true });
     }
   }
});


  

client.on('messageCreate', async m => {
  if (!m.guild) return;
  if (m.author.bot) return;
  if (m.content === 'منشنات') {
 const data = await db.get(`shop_${m.channel.id}`)
let shop = m.channel

    const line = config.line;
    const shopData = await db.get(`shop_${shop.id}`)

if (!data) {
    const replyMessage = await m.reply({ content: `❌ ** هذا الروم ليس مسجل كمتجر**`, ephemeral: false });
    
    // حذف الرسالة بعد 5 ثواني (5000 ملي ثانية)
    setTimeout(() => {
        if(replyMessage){
        replyMessage.delete()
        }
    }, 5000);
    
    return;
}    
      

 let row7 = new ActionRowBuilder()
.addComponents(new ButtonBuilder()
.setLabel("شراء منشنات")
.setStyle("Primary")
.setCustomId("mention"),
new ButtonBuilder()
.setLabel("اضافة شريك")
.setStyle("Primary")
.setCustomId("partner"), 
new ButtonBuilder()
.setLabel("تشفير")
.setStyle("Primary")
.setCustomId("tashfeerk")
)
const setings = shopData;
     const evay = new EmbedBuilder()
    .setAuthor({ name: m.guild.name , iconURL: m.guild.iconURL() })
    .setFooter({ text: m.guild.name , iconURL: m.guild.iconURL() }) //اذا تبي صورة تحت امسح // من اول السطر 
    .setThumbnail(m.guild.iconURL())
    .setTitle(`المنشنات`)
    .setColor('#210852') 
 .setDescription(`**
<a:OzFDenNG:1371238028940673045> - \`every\`: ${setings.every}
<a:IMG_1670:1371237914146770974> - \`here\`: ${setings.here}
<:Cart:1371238330242568283> - \`Shop\`: ${setings.shop}**`)
 .setImage(`${config.line}`)
    .setTimestamp()
      if (data) {
        m.reply({embeds: [evay] ,components: [row7]});
      }
          
        }
        });

client.on('messageCreate', async m => {
  if (!m.guild) return;
  if (m.author.bot) return;
  if (m.content === '+mentions') {
 const data = await db.get(`shop_${m.channel.id}`)
let shop = m.channel

    const line = config.line;
    const shopData = await db.get(`shop_${shop.id}`)

if (!data) {
    const replyMessage = await m.reply({ content: `❌ ** هذا الروم ليس مسجل كمتجر**`, ephemeral: false });
    
    // حذف الرسالة بعد 5 ثواني (5000 ملي ثانية)
    setTimeout(() => {
        if(replyMessage){
        replyMessage.delete()
        }
    }, 5000);
    
    return;
}    
      

  let row7 = new ActionRowBuilder()
.addComponents(new ButtonBuilder()
.setLabel("شراء منشنات")
.setStyle("Primary")
.setCustomId("mention"),
new ButtonBuilder()
.setLabel("اضافة شريك")
.setStyle("Primary")
.setCustomId("partner"), 
new ButtonBuilder()
.setLabel("تشفير")
.setStyle("Primary")
.setCustomId("tashfeerk")
)
const setings = shopData;
     const evay = new EmbedBuilder()
    .setAuthor({ name: m.guild.name , iconURL: m.guild.iconURL() })
    .setFooter({ text: m.guild.name , iconURL: m.guild.iconURL() }) //اذا تبي صورة تحت امسح // من اول السطر 
    .setThumbnail(m.guild.iconURL())
    .setTitle(`المنشنات`)
    .setColor('#210852') 
 .setDescription(`**
<a:OzFDenNG:1371238028940673045> - \`every\`: ${setings.every}
<a:IMG_1670:1371237914146770974> - \`here\`: ${setings.here}
<:Cart:1371238330242568283> - \`Shop\`: ${setings.shop}**`)
 .setImage(`${config.line}`)
    .setTimestamp()
      if (data) {
        m.reply({embeds: [evay] ,components: [row7]});
      }
          
        }
        });
client.on('messageCreate', async m => {
  if (!m.guild) return;
  if (m.author.bot) return;
  if (m.content === '!mentions') {
 const data = await db.get(`shop_${m.channel.id}`)
let shop = m.channel

    const line = config.line;
    const shopData = await db.get(`shop_${shop.id}`)

if (!data) {
    const replyMessage = await m.reply({ content: `❌ ** هذا الروم ليس مسجل كمتجر**`, ephemeral: false });
    
    // حذف الرسالة بعد 5 ثواني (5000 ملي ثانية)
    setTimeout(() => {
        if(replyMessage){
        replyMessage.delete()
        }
    }, 5000);
    
    return;
}    
      

 let row7 = new ActionRowBuilder()
.addComponents(new ButtonBuilder()
.setLabel("شراء منشنات")
.setStyle("Primary")
.setCustomId("mention"),
new ButtonBuilder()
.setLabel("اضافة شريك")
.setStyle("Primary")
.setCustomId("partner"), 
 new ButtonBuilder()
.setLabel("تشفير")
.setStyle("Primary")
.setCustomId("tashfeerk")
)
const setings = shopData;
     const evay = new EmbedBuilder()
    .setAuthor({ name: m.guild.name , iconURL: m.guild.iconURL() })
    .setFooter({ text: m.guild.name , iconURL: m.guild.iconURL() }) //اذا تبي صورة تحت امسح // من اول السطر 
    .setThumbnail(m.guild.iconURL())
    .setTitle(`المنشنات`)
    .setColor('#210852') 
 .setDescription(`**
<a:OzFDenNG:1371238028940673045> - \`every\`: ${setings.every}
<a:IMG_1670:1371237914146770974> - \`here\`: ${setings.here}
<:Cart:1371238330242568283> - \`Shop\`: ${setings.shop}**`)
 .setImage(`${config.line}`)
    .setTimestamp()
      if (data) {
        m.reply({embeds: [evay] ,components: [row7]});
      }
          
        }
        });

client.on('messageCreate', async message => {
  if (message.content === '!deleteAllTicketsAndCredits') {
    // جلب جميع المفاتيح من قاعدة البيانات
    const allKeys = await db.all();

    // تحديد الأنماط التي نريد حذفها
    const patterns = [
      'user_messages_',
'buy_shop_ticket_',
'scam_ticket_',
'Support_ti1cket_',
'auction_ticket_'
    ];

    // ترشيح المفاتيح التي تحتوي على أي من الأنماط المحددة
    const keysToDelete = allKeys.filter(entry =>
      patterns.some(pattern => entry.id.startsWith(pattern))
    );

    // حذف كل المفاتيح التي تطابق الأنماط
    for (const key of keysToDelete) {
      await db.delete(key.id);
    }

    // إرسال رسالة تأكيد
    message.channel.send(`All specified entries have been deleted from the database.`);
  }
});

