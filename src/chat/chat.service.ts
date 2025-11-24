// import { Injectable } from '@nestjs/common';
// import { InjectModel } from '@nestjs/mongoose';
// import { Model, Types } from 'mongoose';
// import {
//   Conversation,
//   ConversationDocument,
//   ConversationStatus,
// } from './schemas/conversation.schema';
// import {
//   Message,
//   MessageDocument,
//   MessageSender,
// } from './schemas/message.schema';
// import { SendMessageDto } from './dto/send-message.dto';
// import { OpenAiReceptionistService } from 'src/ai/openai-receptionist.service';

// @Injectable()
// export class ChatService {
//   constructor(
//     @InjectModel(Conversation.name)
//     private readonly conversationModel: Model<ConversationDocument>,
//     @InjectModel(Message.name)
//     private readonly messageModel: Model<MessageDocument>,
//      private readonly aiReceptionist: OpenAiReceptionistService,

//   ) {}

//   async handleUserMessage(dto: SendMessageDto) {
//     // 1. get / create conversation
//     let conversation: ConversationDocument | null = null;

//     if (dto.conversationId) {
//       conversation = await this.conversationModel.findById(dto.conversationId);
//     }

//     if (!conversation) {
//       conversation = await this.conversationModel.create({
//         status: ConversationStatus.ACTIVE,
//       });
//     }

//     const conversationId = conversation._id as Types.ObjectId;

//     // 2. save user message
//     const userMessage = await this.messageModel.create({
//       conversationId,
//       sender: MessageSender.USER,
//       content: dto.message,
//     });

//     // 3. generate healthcare reply
//     const replyText = await this.generateHealthcareReply(conversation, userMessage);

//     // 4. save bot message
//     const botMessage = await this.messageModel.create({
//       conversationId,
//       sender: MessageSender.BOT,
//       content: replyText,
//     });



//     // 5. return snapshot
//     return {
//       conversationId: conversationId.toString(),
//       messages: [userMessage, botMessage],
//     };
//   }

//   private async generateHealthcareReply(
//     conversation: ConversationDocument,
//     userMessage: MessageDocument,
//   ): Promise<string> {
//     const text = userMessage.content.toLowerCase();

//     if (text.includes('chest pain') || text.includes('emergency')) {
//       return (
//         'If you are experiencing a medical emergency (such as severe chest pain, ' +
//         'difficulty breathing, or loss of consciousness), please call your local ' +
//         'emergency number or go to the nearest emergency department immediately. ' +
//         'This chatbot cannot provide a medical diagnosis.'
//       );
//     }

//     if (text.includes('appointment') || text.includes('book')) {
//       return (
//         'I can help with appointments. Please provide your preferred date, time, ' +
//         'and doctor speciality (e.g., cardiologist, general physician). This is ' +
//         'not a medical diagnosis; a doctor must evaluate your condition.'
//       );
//     }

//     if (text.includes('fever') || text.includes('cough')) {
//       return (
//         'I understand you have symptoms like fever or cough. I cannot diagnose you, but:\n' +
//         '- If symptoms are severe or you have trouble breathing, seek urgent care.\n' +
//         '- Otherwise, consider booking an appointment with a doctor.\n' +
//         'This is general information, not a diagnosis.'
//       );
//     }

//     return (
//       'I am a healthcare assistant bot. I can help with clinic information, appointments, ' +
//       'and general guidance. I cannot provide a medical diagnosis. How can I help you today?'
//     );
//   }
// }
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import {
  Conversation,
  ConversationDocument,
  ConversationStatus,
} from './schemas/conversation.schema';
import {
  Message,
  MessageDocument,
  MessageSender,
} from './schemas/message.schema';
import { SendMessageDto } from './dto/send-message.dto';
// import { OpenAiReceptionistService } from '../ai/openai-receptionist.service';
import { GeminiReceptionistService } from '../ai/gemini-receptionist.service';

@Injectable()
export class ChatService {
  constructor(
    @InjectModel(Conversation.name)
    private readonly conversationModel: Model<ConversationDocument>,

    @InjectModel(Message.name)
    private readonly messageModel: Model<MessageDocument>,

    // private readonly aiReceptionist: OpenAiReceptionistService,
    private readonly aiReceptionist: GeminiReceptionistService,
  ) {}

  /**
   * Main entry: handle a message from the user.
   * - finds/creates conversation
   * - saves user message
   * - builds history
   * - calls OpenAI "Somaj Sebok" receptionist
   * - saves and returns bot message
   */
  async handleUserMessage(dto: SendMessageDto) {
    // 1. Get or create conversation
    let conversation: ConversationDocument | null = null;

    if (dto.conversationId) {
      conversation = await this.conversationModel.findById(dto.conversationId);
    }

    if (!conversation) {
      conversation = await this.conversationModel.create({
        status: ConversationStatus.ACTIVE,
      });
    }

    const conversationId = conversation._id as Types.ObjectId;

    // 2. Save user message
    const userMessage = await this.messageModel.create({
      conversationId,
      sender: MessageSender.USER,
      content: dto.message,
    });

    // 3. Build history text (last 20 messages)
    const historyMessages = await this.messageModel
      .find({ conversationId })
      .sort({ createdAt: 1 })
      .limit(20)
      .lean();

    const historyText = historyMessages
      .map((m) =>
        m.sender === MessageSender.USER
          ? `Patient: ${m.content}`
          : `Somaj Sebok: ${m.content}`,
      )
      .join('\n');

    // 4. Ask OpenAI receptionist (“Somaj Sebok”) for reply
    const replyText = await this.aiReceptionist.reply(
      dto.message,
      historyText,
    );

    // 5. Save bot message
    const botMessage = await this.messageModel.create({
      conversationId,
      sender: MessageSender.BOT,
      content: replyText,
    });

    // 6. Return snapshot to controller
    return {
      conversationId: conversationId.toString(),
      messages: [userMessage, botMessage],
    };
  }
}
